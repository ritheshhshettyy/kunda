from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List
import secrets
import hashlib
from datetime import datetime
from bson import ObjectId

from models import (
    Seva, SevaCreate, SevaBooking, SevaBookingCreate, SevaBookingResponse,
    ContactMessage, ContactMessageCreate, TempleContent, TempleContentUpdate,
    AdminLogin, BookingStatusUpdate, PyObjectId
)
from email_service import email_service

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Kundeshwar Temple API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBasic()

# Simple admin authentication
ADMIN_USERNAME = os.getenv('ADMIN_USERNAME', 'temple_admin')
ADMIN_PASSWORD = os.getenv('ADMIN_PASSWORD', 'admin123')

def verify_admin_credentials(credentials: HTTPBasicCredentials = Depends(security)):
    is_correct_username = secrets.compare_digest(credentials.username, ADMIN_USERNAME)
    is_correct_password = secrets.compare_digest(credentials.password, ADMIN_PASSWORD)
    if not (is_correct_username and is_correct_password):
        raise HTTPException(status_code=401, detail="Invalid admin credentials")
    return credentials.username

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

# Seva Routes
@api_router.get("/seva", response_model=List[Seva])
async def get_all_sevas():
    """Get all active sevas"""
    sevas = await db.sevas.find({"is_active": True}).to_list(100)
    return [Seva(**seva) for seva in sevas]

@api_router.post("/seva/book", response_model=dict)
async def book_seva(booking: SevaBookingCreate):
    """Book a seva"""
    try:
        # Verify seva exists
        seva = await db.sevas.find_one({"_id": ObjectId(booking.seva_id)})
        if not seva:
            raise HTTPException(status_code=404, detail="Seva not found")
        
        # Create booking
        booking_doc = SevaBooking(
            seva_id=PyObjectId(booking.seva_id),
            devotee_name=booking.devotee_name,
            email=booking.email,
            phone=booking.phone,
            booking_date=booking.booking_date,
            status="confirmed"
        )
        
        result = await db.seva_bookings.insert_one(booking_doc.dict(by_alias=True))
        
        # Send confirmation emails
        email_service.send_booking_confirmation(
            booking.email,
            booking.devotee_name,
            seva['name'],
            booking.booking_date
        )
        
        email_service.send_booking_notification_to_admin(
            booking.devotee_name,
            booking.email,
            seva['name'],
            booking.booking_date,
            booking.phone
        )
        
        return {
            "message": "Seva booked successfully",
            "booking_id": str(result.inserted_id),
            "status": "confirmed"
        }
        
    except Exception as e:
        logger.error(f"Error booking seva: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to book seva")

# Contact Routes
@api_router.post("/contact", response_model=dict)
async def submit_contact_form(message: ContactMessageCreate):
    """Submit contact form"""
    try:
        # Save message to database
        contact_doc = ContactMessage(
            name=message.name,
            email=message.email,
            phone=message.phone,
            message=message.message
        )
        
        result = await db.contact_messages.insert_one(contact_doc.dict(by_alias=True))
        
        # Send notification to admin
        email_service.send_contact_form_notification(
            message.name,
            message.email,
            message.phone or "",
            message.message
        )
        
        return {
            "message": "Contact form submitted successfully",
            "id": str(result.inserted_id)
        }
        
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")

# Content Routes
@api_router.get("/content/{section}")
async def get_content(section: str):
    """Get temple content by section"""
    content = await db.temple_content.find_one({"section": section})
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    return content["content"]

# Admin Routes
@api_router.get("/admin/bookings", response_model=List[SevaBookingResponse])
async def get_all_bookings(admin: str = Depends(verify_admin_credentials)):
    """Get all seva bookings (admin only)"""
    pipeline = [
        {
            "$lookup": {
                "from": "sevas",
                "localField": "seva_id",
                "foreignField": "_id",
                "as": "seva_details"
            }
        },
        {
            "$unwind": "$seva_details"
        },
        {
            "$sort": {"created_at": -1}
        }
    ]
    
    bookings = await db.seva_bookings.aggregate(pipeline).to_list(1000)
    
    return [
        SevaBookingResponse(
            id=str(booking["_id"]),
            seva_name=booking["seva_details"]["name"],
            devotee_name=booking["devotee_name"],
            email=booking["email"],
            phone=booking["phone"],
            booking_date=booking["booking_date"],
            status=booking["status"],
            created_at=booking["created_at"]
        )
        for booking in bookings
    ]

@api_router.put("/admin/bookings/{booking_id}/status")
async def update_booking_status(
    booking_id: str, 
    status_update: BookingStatusUpdate,
    admin: str = Depends(verify_admin_credentials)
):
    """Update booking status (admin only)"""
    result = await db.seva_bookings.update_one(
        {"_id": ObjectId(booking_id)},
        {"$set": {"status": status_update.status}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    return {"message": "Booking status updated successfully"}

@api_router.get("/admin/messages", response_model=List[ContactMessage])
async def get_all_messages(admin: str = Depends(verify_admin_credentials)):
    """Get all contact messages (admin only)"""
    messages = await db.contact_messages.find().sort("created_at", -1).to_list(1000)
    return [ContactMessage(**message) for message in messages]

@api_router.put("/admin/messages/{message_id}/read")
async def mark_message_as_read(
    message_id: str,
    admin: str = Depends(verify_admin_credentials)
):
    """Mark message as read (admin only)"""
    result = await db.contact_messages.update_one(
        {"_id": ObjectId(message_id)},
        {"$set": {"is_read": True}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Message not found")
    
    return {"message": "Message marked as read"}

@api_router.get("/admin/content/{section}")
async def get_admin_content(section: str, admin: str = Depends(verify_admin_credentials)):
    """Get content for admin editing"""
    content = await db.temple_content.find_one({"section": section})
    if not content:
        raise HTTPException(status_code=404, detail="Content not found")
    return TempleContent(**content)

@api_router.put("/admin/content/{section}")
async def update_content(
    section: str,
    content_update: TempleContentUpdate,
    admin: str = Depends(verify_admin_credentials)
):
    """Update temple content (admin only)"""
    result = await db.temple_content.update_one(
        {"section": section},
        {
            "$set": {
                "content": content_update.content,
                "updated_at": datetime.utcnow()
            }
        },
        upsert=True
    )
    
    return {"message": "Content updated successfully"}

# Health check
@api_router.get("/")
async def root():
    return {"message": "Kundeshwar Temple API is running", "status": "healthy"}

# Include the router in the main app
app.include_router(api_router)

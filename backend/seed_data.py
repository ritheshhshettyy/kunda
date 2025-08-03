#!/usr/bin/env python3
"""
Database seeding script for Kundeshwar Temple
Run this script once to populate initial data
"""

import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

async def seed_database():
    # MongoDB connection
    mongo_url = os.environ['MONGO_URL']
    client = AsyncIOMotorClient(mongo_url)
    db = client[os.environ['DB_NAME']]

    print("🌱 Seeding Kundeshwar Temple database...")

    # 1. Seed Sevas
    sevas_data = [
        {
            "name": "Abhisheka Seva",
            "price": "₹501",
            "description": "Sacred abhisheka ritual with milk, honey, and sacred waters",
            "duration": "45 minutes",
            "is_active": True
        },
        {
            "name": "Rudrabhisheka",
            "price": "₹1001",
            "description": "Special Rudra mantras with elaborate abhisheka",
            "duration": "1.5 hours",
            "is_active": True
        },
        {
            "name": "Satyanarayana Pooja",
            "price": "₹2001",
            "description": "Complete Satyanarayana Vratham with prasadam",
            "duration": "2 hours",
            "is_active": True
        },
        {
            "name": "Karthika Deepam",
            "price": "₹251",
            "description": "Light sacred lamps during Karthika month",
            "duration": "30 minutes",
            "is_active": True
        },
        {
            "name": "Navagraha Pooja",
            "price": "₹751",
            "description": "Special pooja to appease the nine planets",
            "duration": "1 hour",
            "is_active": True
        },
        {
            "name": "Maha Mrityunjaya Japa",
            "price": "₹1501",
            "description": "108 times chanting of Maha Mrityunjaya mantra",
            "duration": "2 hours",
            "is_active": True
        }
    ]

    # Clear existing sevas and insert new ones
    await db.sevas.delete_many({})
    seva_result = await db.sevas.insert_many(sevas_data)
    print(f"✅ Inserted {len(seva_result.inserted_ids)} sevas")

    # 2. Seed Temple Content
    temple_content_data = [
        {
            "section": "about",
            "content": {
                "name": "Sri Kundeshwar Temple",
                "location": "Kundapur, Karnataka",
                "deity": "Lord Kundeshwara (Lord Shiva)",
                "established": "Ancient Times",
                "description": "The ancient and revered Kundeshwar Temple, located in Kundapur, Karnataka, is primarily dedicated to Lord Kundeshwara (a form of Lord Shiva). This sacred shrine holds immense cultural, architectural, and spiritual significance in the coastal region of Karnataka.",
                "significance": [
                    "Ancient center of Shaivite worship",
                    "Architectural marvel with traditional craftsmanship",
                    "Source of spiritual solace for thousands of devotees",
                    "Preservation of coastal Karnataka's cultural heritage"
                ]
            }
        },
        {
            "section": "history",
            "content": {
                "title": "Divine History of Kundeshwar Temple",
                "description": "The sacred Kundeshwar Temple has been a beacon of spirituality for centuries. According to ancient texts and local traditions, this divine abode of Lord Shiva was established to bring peace and prosperity to the coastal region. The temple showcases traditional Tuluva and Dravidian architectural styles, with intricate carvings that narrate stories from Hindu scriptures. The temple has been patronized by various dynasties and continues to be a center of devotion and cultural heritage.",
                "festivals": [
                    {
                        "name": "Maha Shivaratri",
                        "date": "March 2025",
                        "description": "Grand celebration with night-long prayers and abhisheka"
                    },
                    {
                        "name": "Kartika Mahatme",
                        "date": "November 2024",
                        "description": "Month-long festival with daily special poojas"
                    },
                    {
                        "name": "Deepavali",
                        "date": "October 2024",
                        "description": "Festival of lights with special temple illumination"
                    },
                    {
                        "name": "Ganesha Chaturthi",
                        "date": "August 2024",
                        "description": "Lord Ganesha celebration with procession"
                    }
                ]
            }
        },
        {
            "section": "contact",
            "content": {
                "address": "Kundeshwar Temple, Kundapur, Udupi District, Karnataka 576201",
                "phone": "+91 8252-TEMPLE",
                "email": "info@kundeshwartemple.org",
                "website": "www.kundeshwartemple.org",
                "darshan_timings": {
                    "morning": "5:00 AM - 12:00 PM",
                    "evening": "4:00 PM - 8:00 PM",
                    "special_days": "Extended timings on festivals and auspicious days"
                }
            }
        }
    ]

    # Clear existing content and insert new ones
    await db.temple_content.delete_many({})
    for content_item in temple_content_data:
        await db.temple_content.insert_one(content_item)
    
    print(f"✅ Inserted {len(temple_content_data)} temple content sections")

    # 3. Create indexes for better performance
    await db.seva_bookings.create_index([("email", 1)])
    await db.seva_bookings.create_index([("booking_date", 1)])
    await db.contact_messages.create_index([("created_at", -1)])
    await db.sevas.create_index([("is_active", 1)])
    
    print("✅ Created database indexes")

    client.close()
    print("🎉 Database seeding completed successfully!")

if __name__ == "__main__":
    asyncio.run(seed_database())
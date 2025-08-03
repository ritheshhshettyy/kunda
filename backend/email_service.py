import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from datetime import datetime
import logging

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.smtp_server = os.getenv('SMTP_SERVER', 'smtp.gmail.com')
        self.smtp_port = int(os.getenv('SMTP_PORT', '587'))
        self.smtp_username = os.getenv('SMTP_USERNAME', '')
        self.smtp_password = os.getenv('SMTP_PASSWORD', '')
        self.from_email = os.getenv('FROM_EMAIL', 'temple@kundeshwartemple.org')
        self.admin_email = os.getenv('ADMIN_EMAIL', 'admin@kundeshwartemple.org')

    def send_email(self, to_email: str, subject: str, body: str, is_html: bool = True):
        """Send email using SMTP"""
        try:
            if not self.smtp_username or not self.smtp_password:
                logger.warning("Email credentials not configured. Email not sent.")
                print(f"📧 [MOCK EMAIL] To: {to_email}")
                print(f"📧 [MOCK EMAIL] Subject: {subject}")
                print(f"📧 [MOCK EMAIL] Body: {body}")
                return True

            msg = MIMEMultipart('alternative')
            msg['From'] = self.from_email
            msg['To'] = to_email
            msg['Subject'] = subject

            if is_html:
                msg.attach(MIMEText(body, 'html'))
            else:
                msg.attach(MIMEText(body, 'plain'))

            server = smtplib.SMTP(self.smtp_server, self.smtp_port)
            server.starttls()
            server.login(self.smtp_username, self.smtp_password)
            server.send_message(msg)
            server.quit()

            logger.info(f"Email sent successfully to {to_email}")
            return True

        except Exception as e:
            logger.error(f"Failed to send email: {str(e)}")
            # Mock email for development
            print(f"📧 [MOCK EMAIL] To: {to_email}")
            print(f"📧 [MOCK EMAIL] Subject: {subject}")
            print(f"📧 [MOCK EMAIL] Body: {body}")
            return False

    def send_booking_confirmation(self, devotee_email: str, devotee_name: str, seva_name: str, booking_date: datetime):
        """Send seva booking confirmation to devotee"""
        subject = "🙏 Seva Booking Confirmation - Sri Kundeshwar Temple"
        
        body = f"""
        <html>
        <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f9f9f9;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                
                <!-- Header -->
                <div style="background: linear-gradient(135deg, #ea580c 0%, #fb923c 100%); color: white; padding: 30px 20px; text-align: center;">
                    <h1 style="margin: 0; font-size: 28px;">🕉️ Sri Kundeshwar Temple</h1>
                    <p style="margin: 10px 0 0 0; opacity: 0.9;">Kundapur, Karnataka</p>
                </div>
                
                <!-- Content -->
                <div style="padding: 30px 20px;">
                    <h2 style="color: #ea580c; margin-bottom: 20px;">Seva Booking Confirmed! 🙏</h2>
                    
                    <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                        Dear <strong>{devotee_name}</strong>,
                    </p>
                    
                    <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                        We are pleased to confirm your seva booking at Sri Kundeshwar Temple. May Lord Kundeshwara bless you with peace and prosperity.
                    </p>
                    
                    <!-- Booking Details -->
                    <div style="background-color: #fef3e2; border: 2px solid #fed7aa; border-radius: 8px; padding: 20px; margin: 20px 0;">
                        <h3 style="color: #ea580c; margin-top: 0;">Booking Details:</h3>
                        <p style="margin: 8px 0; color: #374151;"><strong>Seva:</strong> {seva_name}</p>
                        <p style="margin: 8px 0; color: #374151;"><strong>Date:</strong> {booking_date.strftime("%B %d, %Y at %I:%M %p")}</p>
                        <p style="margin: 8px 0; color: #374151;"><strong>Devotee:</strong> {devotee_name}</p>
                        <p style="margin: 8px 0; color: #374151;"><strong>Status:</strong> <span style="color: #059669; font-weight: bold;">Confirmed</span></p>
                    </div>
                    
                    <div style="background-color: #f0f9f4; border-left: 4px solid #10b981; padding: 15px; margin: 20px 0;">
                        <h4 style="color: #065f46; margin-top: 0;">Important Instructions:</h4>
                        <ul style="color: #374151; line-height: 1.6;">
                            <li>Please arrive 30 minutes before the scheduled time</li>
                            <li>Traditional attire is recommended</li>
                            <li>Bring a valid ID for verification</li>
                            <li>Mobile phones should be kept on silent mode</li>
                        </ul>
                    </div>
                    
                    <p style="font-size: 16px; color: #374151; line-height: 1.6;">
                        For any queries, please contact us at <strong>+91 8252-TEMPLE</strong> or email us at <strong>info@kundeshwartemple.org</strong>
                    </p>
                </div>
                
                <!-- Footer -->
                <div style="background-color: #374151; color: white; padding: 20px; text-align: center;">
                    <p style="margin: 0; font-size: 14px;">
                        🕉️ May Lord Kundeshwara bless you with peace and prosperity 🙏
                    </p>
                    <p style="margin: 10px 0 0 0; font-size: 12px; opacity: 0.7;">
                        Sri Kundeshwar Temple, Kundapur, Karnataka 576201
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        self.send_email(devotee_email, subject, body, is_html=True)

    def send_booking_notification_to_admin(self, devotee_name: str, devotee_email: str, seva_name: str, booking_date: datetime, phone: str):
        """Send booking notification to temple admin"""
        subject = f"🔔 New Seva Booking - {seva_name}"
        
        body = f"""
        <html>
        <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f9f9f9;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 10px; padding: 30px;">
                <h2 style="color: #ea580c;">🔔 New Seva Booking Received</h2>
                
                <div style="background-color: #fef3e2; border: 2px solid #fed7aa; border-radius: 8px; padding: 20px;">
                    <h3 style="color: #ea580c; margin-top: 0;">Booking Details:</h3>
                    <p><strong>Seva:</strong> {seva_name}</p>
                    <p><strong>Devotee Name:</strong> {devotee_name}</p>
                    <p><strong>Email:</strong> {devotee_email}</p>
                    <p><strong>Phone:</strong> {phone}</p>
                    <p><strong>Booking Date:</strong> {booking_date.strftime("%B %d, %Y at %I:%M %p")}</p>
                    <p><strong>Received At:</strong> {datetime.now().strftime("%B %d, %Y at %I:%M %p")}</p>
                </div>
                
                <p style="margin-top: 20px; color: #374151;">
                    Please log into the admin panel to manage this booking.
                </p>
            </div>
        </body>
        </html>
        """
        
        self.send_email(self.admin_email, subject, body, is_html=True)

    def send_contact_form_notification(self, name: str, email: str, phone: str, message: str):
        """Send contact form submission to temple admin"""
        subject = f"📞 New Contact Form Submission from {name}"
        
        body = f"""
        <html>
        <body style="font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f9f9f9;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 10px; padding: 30px;">
                <h2 style="color: #ea580c;">📞 New Contact Form Submission</h2>
                
                <div style="background-color: #f0f9f4; border: 2px solid #bbf7d0; border-radius: 8px; padding: 20px;">
                    <h3 style="color: #065f46; margin-top: 0;">Contact Details:</h3>
                    <p><strong>Name:</strong> {name}</p>
                    <p><strong>Email:</strong> {email}</p>
                    <p><strong>Phone:</strong> {phone or 'Not provided'}</p>
                    <p><strong>Received At:</strong> {datetime.now().strftime("%B %d, %Y at %I:%M %p")}</p>
                </div>
                
                <div style="background-color: #fef3e2; border-radius: 8px; padding: 20px; margin-top: 15px;">
                    <h4 style="color: #ea580c; margin-top: 0;">Message:</h4>
                    <p style="color: #374151; line-height: 1.6; white-space: pre-wrap;">{message}</p>
                </div>
                
                <p style="margin-top: 20px; color: #374151;">
                    Please respond to the devotee at <strong>{email}</strong>
                </p>
            </div>
        </body>
        </html>
        """
        
        self.send_email(self.admin_email, subject, body, is_html=True)

# Create global email service instance
email_service = EmailService()
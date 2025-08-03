# API Contracts - Kundeshwar Temple Website

## Backend Integration Plan

### Current Mock Data (to be replaced)
- `mock.js` contains all temple info, seva list, festivals, testimonials, contact info, gallery images
- Frontend components currently use mock data for booking, contact form, etc.

### Database Models Required

#### 1. Seva Model
```python
- id: ObjectId
- name: String
- price: String 
- description: String
- duration: String
- is_active: Boolean
```

#### 2. SevaBooking Model
```python
- id: ObjectId
- seva_id: ObjectId (reference)
- devotee_name: String
- email: String
- phone: String
- booking_date: DateTime
- status: String (pending/confirmed/completed)
- created_at: DateTime
```

#### 3. ContactMessage Model
```python
- id: ObjectId
- name: String
- email: String
- phone: String
- message: String
- created_at: DateTime
- is_read: Boolean
```

#### 4. TempleContent Model
```python
- id: ObjectId
- section: String (about/history/contact)
- content: Dict
- updated_at: DateTime
```

### API Endpoints to Implement

#### Seva Management
- `GET /api/seva` - Get all active sevas
- `POST /api/seva/book` - Book a seva
- `GET /api/admin/bookings` - Get all bookings (admin)
- `PUT /api/admin/bookings/{id}/status` - Update booking status

#### Contact Management  
- `POST /api/contact` - Submit contact form
- `GET /api/admin/messages` - Get all messages (admin)

#### Content Management (Admin)
- `GET /api/admin/content/{section}` - Get content for section
- `PUT /api/admin/content/{section}` - Update content

#### Authentication (Simple)
- `POST /api/admin/login` - Admin login
- Basic auth middleware for admin routes

### Frontend Integration Changes

#### Remove Mock Data Usage:
1. **SevaList.js**: Replace mock `sevaList` with API call to `/api/seva`
2. **Contact.js**: Replace mock form submission with API call to `/api/contact`  
3. **About.js**: Replace mock `templeInfo` with API call to `/api/content/about`
4. **History.js**: Replace mock data with API calls
5. **Header.js & Footer.js**: Use dynamic contact info from API

#### Add New Components:
1. **Admin Login Page**: Simple login form
2. **Admin Dashboard**: Manage bookings, messages, content
3. **Booking Confirmation**: Show booking details after submission
4. **Email Templates**: Simple email notifications

### Email Integration
- Use environment variables for email service (simple SMTP)
- Send booking confirmations to devotees
- Send booking notifications to temple admin
- Send contact form submissions to temple admin

### Implementation Priority
1. ✅ Setup database models and basic CRUD
2. ✅ Implement seva booking API with email notifications
3. ✅ Implement contact form API with email notifications
4. ✅ Create simple admin authentication
5. ✅ Build admin dashboard for managing bookings and messages
6. ✅ Replace frontend mock data with API calls
7. ✅ Test end-to-end functionality

### Notes
- Keep admin UI simple - basic tables and forms
- Use environment variables for email configuration
- Simple session-based admin authentication
- Basic validation and error handling
- Focus on core functionality, avoid over-engineering
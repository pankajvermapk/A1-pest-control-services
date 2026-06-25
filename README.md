# A1 Pest Control - MERN Stack Website

## Project Structure
```
a1pest/
├── backend/          ← Express + MongoDB API
│   ├── index.js
│   ├── middleware/auth.js
│   ├── models/       (User, Booking, Service, Review, Gallery)
│   ├── routes/       (auth, bookings, services, reviews, contact, gallery)
│   └── .env.example
└── frontend/         ← React App
    └── src/
        ├── App.js
        ├── context/AuthContext.js
        ├── utils/api.js
        ├── components/common/ (Navbar, Footer)
        └── pages/ (Home, Services, Booking, Reviews, Contact, AdminLogin, AdminDashboard)
```

## Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your .env values (MongoDB URI, Gmail credentials, etc.)
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start
```

### 3. First Time Setup
After starting backend, call these endpoints once:

**Create Admin User:**
```
POST http://localhost:5000/api/auth/seed-admin
```

**Seed Default Services:**
Login to admin dashboard → Services tab → Click "Seed Default Services"

OR call directly (with admin token):
```
POST http://localhost:5000/api/services/seed/init
```

## Admin Credentials (Default)
- **Email:** admin@a1pestcontrol.in (or your ADMIN_EMAIL in .env)
- **Password:** Admin@123
- **URL:** http://localhost:3000/admin

## Key Features
- 🏠 Public website with Home, Services, Booking, Reviews, Contact pages
- 📅 Online booking with email notifications
- ⭐ Customer reviews with admin approval
- 🔐 JWT-based admin authentication
- 📊 Admin dashboard with bookings, reviews, services, gallery management
- 📧 Nodemailer email on booking & contact form
- 📱 Fully responsive mobile-friendly design

## Environment Variables (.env)
| Variable | Description |
|----------|-------------|
| PORT | Server port (default: 5000) |
| MONGO_URI | MongoDB Atlas connection string |
| JWT_SECRET | Secret key for JWT tokens |
| CLIENT_URL | Frontend URL for CORS |
| EMAIL_USER | Gmail address for sending emails |
| EMAIL_PASS | Gmail App Password (not your login password) |
| ADMIN_EMAIL | Admin email to receive notifications |

## Gmail App Password Setup
1. Enable 2-Factor Authentication on Google
2. Go to Google Account → Security → App Passwords
3. Generate password for "Mail"
4. Use that password in EMAIL_PASS

## API Endpoints
| Method | Endpoint | Auth |
|--------|----------|------|
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Protected |
| POST | /api/auth/seed-admin | Public (once) |
| GET | /api/services | Public |
| POST | /api/bookings | Public |
| GET | /api/bookings | Admin |
| GET | /api/reviews | Public |
| POST | /api/reviews | Public |
| POST | /api/contact | Public |
| GET | /api/gallery | Public |

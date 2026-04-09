# 🚀 Varkhad Technologies Private Limited — Website

A complete full-stack website with MongoDB integration, CV upload, AI chatbot, admin dashboard, and more.

---

## 📁 Project Structure

```
varkhad-technologies/
├── frontend/                  # Static HTML/CSS/JS website
│   ├── index.html             # Home Page
│   ├── about.html             # About Us
│   ├── services.html          # Services
│   ├── careers.html           # Careers + Application Form
│   ├── contact.html           # Contact
│   ├── admin.html             # Admin Dashboard
│   ├── css/
│   │   └── style.css          # Global Stylesheet
│   └── js/
│       ├── main.js            # Core JS (animations, toast, stars)
│       ├── chatbot.js         # AI Rule-based Chatbot
│       ├── careers.js         # Application Form Logic
│       ├── contact.js         # Contact Form Logic
│       └── admin.js           # Admin Dashboard Logic
│
└── backend/                   # Node.js + Express API
    ├── server.js              # Entry Point
    ├── .env                   # Environment Variables
    ├── config/
    │   ├── db.js              # MongoDB Connection
    │   └── cloudinary.js      # CV Upload Config
    ├── models/
    │   ├── Candidate.js       # Candidate Schema
    │   ├── Review.js          # Review/Rating Schema
    │   └── Contact.js         # Contact Message Schema
    ├── controllers/
    │   ├── candidateController.js
    │   ├── reviewController.js
    │   └── contactController.js
    └── routes/
        ├── candidateRoutes.js
        ├── reviewRoutes.js
        └── contactRoutes.js
```

---

## 🔧 Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install

# Edit .env file with your credentials
nano .env
```

**Configure `.env`:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/varkhadDB
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
NODE_ENV=development
```

```bash
# Start backend
npm start

# OR with auto-reload
npm run dev   # requires: npm i -g nodemon
```

### 2. Frontend Setup

Open `frontend/index.html` in a browser, OR use a local server:

```bash
# Install live-server globally
npm install -g live-server

# Run from the frontend directory
cd frontend
live-server
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/candidates` | Submit job application (with CV) |
| GET | `/api/candidates` | Get all candidates (Admin) |
| GET | `/api/candidates/:id` | Get single candidate |
| PUT | `/api/candidates/:id/status` | Update candidate status |
| DELETE | `/api/candidates/:id` | Delete candidate |
| POST | `/api/reviews` | Submit review |
| GET | `/api/reviews` | Get approved reviews + avg rating |
| GET | `/api/reviews/admin` | All reviews (Admin) |
| PUT | `/api/reviews/:id/approve` | Approve review |
| DELETE | `/api/reviews/:id` | Delete review |
| POST | `/api/contact` | Submit contact message |
| GET | `/api/contact` | All messages (Admin) |
| PUT | `/api/contact/:id/read` | Mark message as read |
| GET | `/api/health` | Health check |

---

## 🔐 Admin Dashboard

- URL: `frontend/admin.html`
- **Default Login:**
  - Username: `admin`
  - Password: `varkhad2024`
- Features: View candidates, update status, manage reviews, read messages, export CSV

> ⚠️ **Change the default password** before deploying to production!

---

## ☁️ Deployment

### Frontend → Netlify / Vercel
1. Drag & drop the `frontend/` folder to Netlify
2. Or connect GitHub repo to Vercel

### Backend → Render / Railway
1. Push `backend/` to GitHub
2. Connect to Render: `npm start` as start command
3. Add all `.env` variables in Render's environment settings

### Database → MongoDB Atlas
1. Create free cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create database user
3. Copy connection string to `.env`

### CV Storage → Cloudinary
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Copy Cloud Name, API Key, API Secret to `.env`

---

## 📞 Company Contact Info

- **Phone:** +91 9935600481 (Click-to-call enabled)
- **Email:** mv4708466@gmail.com
- **WhatsApp:** +91 9935600481
- **Address:** Banpurva Semari Akodha, Karchhana, Prayagraj - 212301

---

## ✨ Features Summary

| Feature | Status |
|---------|--------|
| 5 Pages (Home, About, Services, Careers, Contact) | ✅ |
| Responsive Design (Mobile + Desktop) | ✅ |
| Dark Tech Theme | ✅ |
| Smooth Animations & Transitions | ✅ |
| Loading Screen | ✅ |
| AI Rule-Based Chatbot | ✅ |
| WhatsApp Integration | ✅ |
| Click-to-Call | ✅ |
| Google Maps Integration | ✅ |
| Candidate Registration Form | ✅ |
| CV Upload (Cloudinary) | ✅ |
| 5-Star Rating System | ✅ |
| Dynamic Average Rating | ✅ |
| Admin Dashboard | ✅ |
| Admin Login (Protected) | ✅ |
| Status Management | ✅ |
| CSV Export | ✅ |
| MongoDB Integration | ✅ |
| REST API (Node.js + Express) | ✅ |
| Form Validation (Frontend + Backend) | ✅ |
| Toast Notifications | ✅ |
| SEO Optimized | ✅ |

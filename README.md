# AI & Robotics Summer Workshop — Kidrove

A responsive workshop landing page built with React.js (frontend) and Express.js (backend).

---

## Project Structure

```
workshop-app/
├── frontend/
│   ├── index.html          ← Standalone HTML (works without npm)
│   ├── package.json
│   └── src/
│       └── App.jsx         ← React component version
└── backend/
    ├── server.js           ← Express.js API
    └── package.json
```

---

## Quick Start

### Backend (Express API)

```bash
cd backend
npm install
node server.js
# Server runs on http://localhost:5000
```

### Frontend (React)

```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```

> **Quick demo:** Open `frontend/index.html` directly in a browser — no npm needed!

---

## API Endpoint

### `POST /api/enquiry`

Accepts registration form data.

**Request Body:**
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "phone": "9876543210"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Registration successful! We will contact you soon.",
  "data": { "id": 1718236800000, "name": "Priya Sharma" }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "errors": ["Valid email is required"]
}
```

---

## Features

**Frontend (React.js)**
- Hero section with workshop title, description, and Enroll Now button
- Workshop Details section (age, duration, mode, fee, start date, certificate)
- 6 Learning Outcomes cards
- 5 FAQ accordion items
- Registration Form with client-side validation (name, email, phone)
- POST /api/enquiry integration with loading state
- Fully responsive (mobile-first)

**Backend (Express.js)**
- `POST /api/enquiry` — validates fields, stores in memory, returns success/error JSON
- `GET /api/health` — health check endpoint
- CORS enabled for React dev server
- MongoDB integration: replace in-memory `enquiries` array with `mongoose` model

---

## Approach

Built a dark-themed, space-inspired UI to match the "AI & Robotics" theme — deliberately distinct from the typical warm/cream workshop landing page aesthetic. The signature element is the gradient text hero headline and the neon accent system (electric blue + cyan), which visually reinforces the tech/AI identity of the content.

## Improvements with more time

- Add MongoDB with Mongoose for persistent storage
- Add Tailwind CSS for maintainability
- TypeScript types for form state and API responses
- Smooth scroll animations with Framer Motion
- Admin dashboard to view all enquiries
- Email confirmation with Nodemailer on successful registration
- Deploy frontend to Vercel, backend to Railway

# 🏎 Chitz Auto Dealership

A full-stack car dealership web app — browse inventory, rent or buy vehicles, manage requests as an admin, and send contact messages that arrive in Gmail.

## 🔗 Live Links

| | |
|---|---|
| **Frontend** | https://chitz-auto.netlify.app |
| **Backend API** | https://invigorating-success-production-16e44b59.up.railway.app |
| **Health check** | https://invigorating-success-production-16e44b59.up.railway.app/ |

## ✨ Features

- **Car inventory** — browse cars with images, descriptions, and separate rent/sale prices
- **Search & filter** — search by make/model, filter by price range
- **Car detail modal** — click a car image to see full details
- **Rent / Buy flows** — add a car to your selection and submit a request from the dashboard
- **User accounts** — register, login (JWT), user dashboard with request status
- **Admin dashboard** — view all requests, approve/reject, add/remove cars
- **Notifications** — toast alerts when a request is submitted (admin) or approved/rejected (user)
- **Contact form** — sends email via Gmail API to `msukutwanigel@gmail.com`
- **Responsive design** — works on desktop, tablet, and mobile

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite, React Router v6, React Hot Toast |
| Backend | Node.js + Express, MongoDB (Mongoose), JWT auth, Bcrypt |
| Email | Gmail API (OAuth 2.0) |
| Hosting | Netlify (frontend), Railway (backend), MongoDB Atlas (database) |

## 📁 Project Structure
Chitz-Auto-frontend/ # React app
src/
App.jsx # Homepage + inventory + add-car form
ContactSection.jsx # Contact form → backend
Dashboard.jsx # User dashboard
AdminDashboard.jsx # Admin dashboard
LocationSection.jsx # Showroom details
config.js # API_BASE (Railway URL)
...

Chitz-Auto/backend/ # Express API
app.js # Server + CORS + routes
routes/
carRoutes.js # /api/cars
userRoutes.js # /api/users
requestRoutes.js # /api/requests
contactRoutes.js # /api/contact → Gmail API
models/
Car.js, User.js, Request.js

text

## 🚀 Running Locally

### Backend
```bash
cd backend
npm install
# create .env with:
# DATABASE_URL=mongodb+srv://...
# JWT_SECRET=your_secret
# GMAIL_ACCESS_TOKEN=ya29...
npm start
Frontend
bash
cd Chitz-Auto-frontend
npm install
npm run dev
🔐 Environment Variables (Railway)
Variable	Purpose
DATABASE_URL	MongoDB Atlas connection string
JWT_SECRET	Secret for signing JWT tokens
GMAIL_ACCESS_TOKEN	Gmail API OAuth access token
📧 Contact Form — Gmail API Notes
The contact form calls POST /api/contact, which sends an email via the Gmail API using GMAIL_ACCESS_TOKEN.

⚠️ 
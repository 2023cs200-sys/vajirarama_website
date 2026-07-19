# vajirarama_website
# 🛕 Siri Vajirarama Temple Website

A modern, responsive, and content-driven web platform developed for **Siri Vajirarama Temple** to celebrate its **125th Anniversary**. The system consists of a public website, an admin dashboard for content management, and a RESTful backend API.

---

# 🚀 Tech Stack

## Frontend

- React 19
- Vite
- React Router
- TanStack Query
- Axios
- Tailwind CSS
- shadcn/ui
- Framer Motion

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Cloudinary
- Multer
- Nodemailer

## Admin Dashboard

- React (Separate Application)

## Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |

---

# 🏗️ System Architecture

```text
                    Users
                      │
          React Public Website
                      │
              REST API (Express)
                      │
      ┌───────────────┼───────────────┐
      │               │               │
 Authentication   Content API     Upload API
      │               │               │
      └───────────────┼───────────────┘
                      │
                 MongoDB Atlas
                      │
                 Cloudinary
                      │
             React Admin Dashboard
```

---

# 📁 Project Structure

```text
vajirarama-project/
│
├── client/          # Public Website
├── admin/           # Admin Dashboard
├── server/          # Backend API
└── docs/            # Documentation
```

---

# 💻 Client Structure

```text
client/
│
├── public/
│
├── src/
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── ui/
│   │   ├── cards/
│   │   └── sections/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── About/
│   │   ├── History/
│   │   ├── Anniversary/
│   │   ├── Events/
│   │   ├── Gallery/
│   │   ├── Monks/
│   │   ├── Publications/
│   │   ├── Library/
│   │   ├── Sermons/
│   │   └── Contact/
│   │
│   ├── hooks/
│   ├── services/
│   ├── api/
│   ├── routes/
│   ├── context/
│   ├── utils/
│   ├── constants/
│   ├── animations/
│   ├── layouts/
│   │
│   ├── App.jsx
│   └── main.jsx
```

---

# 🖥️ Admin Structure

```text
admin/
│
├── src/
│   │
│   ├── components/
│   │   ├── Sidebar/
│   │   ├── Navbar/
│   │   ├── Tables/
│   │   ├── Forms/
│   │   └── Editor/
│   │
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Users/
│   │   ├── Homepage/
│   │   ├── About/
│   │   ├── Events/
│   │   ├── Gallery/
│   │   ├── Monks/
│   │   ├── Publications/
│   │   ├── Sermons/
│   │   ├── Donations/
│   │   └── Settings/
│   │
│   ├── services/
│   ├── api/
│   ├── hooks/
│   ├── context/
│   │
│   └── App.jsx
```

---

# ⚙️ Backend Structure

```text
server/
│
├── src/
│   │
│   ├── config/
│   │   ├── db.js
│   │   └── cloudinary.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── event.controller.js
│   │   ├── gallery.controller.js
│   │   ├── monk.controller.js
│   │   ├── publication.controller.js
│   │   ├── homepage.controller.js
│   │   ├── page.controller.js
│   │   └── upload.controller.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Event.js
│   │   ├── Gallery.js
│   │   ├── Monk.js
│   │   ├── Publication.js
│   │   ├── Sermon.js
│   │   ├── Page.js
│   │   ├── Contact.js
│   │   └── Donation.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── event.routes.js
│   │   ├── gallery.routes.js
│   │   ├── monk.routes.js
│   │   ├── publication.routes.js
│   │   ├── page.routes.js
│   │   └── upload.routes.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── upload.js
│   │   └── errorHandler.js
│   │
│   ├── services/
│   │   ├── cloudinary.service.js
│   │   └── email.service.js
│   │
│   ├── utils/
│   ├── validators/
│   │
│   ├── app.js
│   └── server.js
```

---

# 🗄️ MongoDB Collections

```text
users
events
gallery
monks
publications
sermons
anniversary
homepage
pages
contacts
donations
settings
notifications
news
banners
testimonials
faqs
```

---

# 🛠️ Admin Dashboard Modules

All website content should be managed dynamically through the Admin Dashboard.

- Dashboard
- Content Management
- Homepage
- Hero Section
- Announcements
- Events
- Gallery
- Monks
- History
- Timeline
- 125th Anniversary
- Library
- Books
- Publications
- Videos
- Photo Albums
- Testimonials
- Donations
- Messages
- Settings
- Admin Management
- Role Management
- SEO
- Analytics

---

# 🔄 Dynamic Content Flow

Instead of hardcoding website content, the system follows a dynamic content flow.

```text
Admin Dashboard
       │
       ▼
MongoDB Database
       │
       ▼
REST API
       │
       ▼
React Frontend
       │
       ▼
Updated Website
```

Example:

```text
Admin creates a new event

Title
Image
Date
Location
Description
Button

↓

Saved to MongoDB

↓

Displayed automatically on the website
```

---

# 🔐 Authentication Flow

```text
Admin Login
      │
      ▼
JWT Authentication
      │
      ▼
Refresh Token
      │
      ▼
Protected Routes
      │
      ▼
Role-Based Access Control

• Super Admin
• Admin
• Editor
• Content Manager
```

---

# ♻️ Reusable Components

The application is built using reusable UI components.

```text
EventCard
GalleryCard
TimelineCard
MonkCard
PublicationCard
NewsCard
ServiceCard
DonationCard
Button
Modal
Carousel
SectionTitle
```

---

# 🌐 API Structure

```text
api/
│
├── auth.js
├── events.js
├── gallery.js
├── monks.js
├── homepage.js
├── publication.js
└── upload.js
```

---

# 🗂️ Content Management Model

```text
Homepage
    │
    ▼
Hero Section
    │
    ▼
Content Sections
    │
    ▼
Cards
    │
    ▼
Buttons
    │
    ▼
Images
    │
    ▼
Content
    │
    ▼
SEO
```

All website content should be editable through the Admin Dashboard without modifying the source code.

---

# 🎯 Project Goals

- Modern and responsive UI
- Celebrate the 125th Anniversary of Siri Vajirarama Temple
- Dynamic content management through an Admin Dashboard
- Scalable and maintainable architecture
- Secure authentication and role-based access
- Optimized media management with Cloudinary
- Clean, reusable, and modular codebase
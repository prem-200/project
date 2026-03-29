# Prem Software Solutions - MERN Stack Website

A complete MERN stack (MongoDB, Express, React, Node.js) professional freelance software development website with modern dark theme and glassmorphism design.

## Features

✅ Modern dark theme with gradient accents
✅ Fully responsive design
✅ Contact form with MongoDB storage
✅ Admin panel for managing inquiries
✅ Professional service showcase
✅ Product pricing pages
✅ About page with timeline
✅ React Router for navigation
✅ REST API backend

## Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Axios
- Bootstrap 5
- Font Awesome Icons

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- ES6 Modules
- CORS enabled

## Project Structure

```
project/
├── backend/
│   ├── models/
│   │   └── Contact.js
│   ├── routes/
│   │   └── contactRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Footer.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Services.js
    │   │   ├── Products.js
    │   │   ├── About.js
    │   │   ├── Contact.js
    │   │   ├── AdminLogin.js
    │   │   └── AdminDashboard.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
npm start
```

Backend runs on: `http://localhost:5000`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

### 3. Database

MongoDB connection string in `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
```

The database will automatically create a `contacts` collection.

## Pages

1. **Home** (`/`) - Hero section, stats, services preview
2. **Services** (`/services`) - Detailed service cards
3. **Products** (`/products`) - Billing software features & pricing
4. **About** (`/about`) - Professional timeline
5. **Contact** (`/contact`) - Contact form
6. **Admin Login** (`/admin`) - Admin authentication
7. **Admin Dashboard** (`/admin/dashboard`) - Manage inquiries

## Admin Access

**URL:** `http://localhost:3000/admin`

**Credentials:**
- Username: `admin`
- Password: `password`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/contacts | Get all contacts |
| POST | /api/contact | Submit contact form |
| DELETE | /api/contacts/:id | Delete a contact |

## Features Breakdown

### Frontend Features:
- Animated counter statistics
- Smooth page transitions
- Responsive navigation
- Glassmorphism cards
- Hover effects
- Form validation
- Admin authentication

### Backend Features:
- RESTful API
- MongoDB integration
- CORS enabled
- Error handling
- ES6 modules

## Running the Project

1. **Start MongoDB** (if not running):
   ```bash
   mongod
   ```

2. **Start Backend**:
   ```bash
   cd backend
   npm start
   ```

3. **Start Frontend** (new terminal):
   ```bash
   cd frontend
   npm start
   ```

4. **Access Website**:
   - Main Site: `http://localhost:3000`
   - Admin Panel: `http://localhost:3000/admin`

## Customization

### Colors
Edit `frontend/src/App.css`:
```css
:root {
  --primary: #6366f1;
  --secondary: #8b5cf6;
  --dark: #0f172a;
}
```

### Content
- Update company name in Navbar component
- Modify service descriptions in Home/Services pages
- Update pricing plans in Products page
- Change about information in About page

## Production Deployment

1. Build frontend:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy backend to Heroku/AWS/DigitalOcean
3. Deploy frontend to Netlify/Vercel
4. Update API URLs in frontend
5. Use MongoDB Atlas for production database

## License

MIT License - Free to use for personal and commercial projects.

## Support

For issues or questions, visit the admin dashboard or contact through the website.

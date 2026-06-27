# Quick Start Guide

## Prerequisites
- Node.js and npm installed
- MongoDB installed and running locally (or MongoDB Atlas connection string)

## Setup Backend

### 1. Install MongoDB
- Download from: https://www.mongodb.com/try/download/community
- Install and run MongoDB service

### 2. Setup Backend
```bash
cd backend
npm install
```

### 3. Start Backend
```bash
npm run dev
```
Backend will run on `http://localhost:5000`

## Setup Frontend

### 1. Install Frontend Dependencies
```bash
npm install
```

### 2. Start Frontend
```bash
npm run dev
```
Frontend will run on `http://localhost:5173` (or next available port)

## Test the Application

### 1. Create an Account
- Go to http://localhost:5173/login
- Click "Sign Up" tab
- Create account with:
  - Name: John Doe
  - Email: john@example.com
  - Password: 123456

### 2. Report a Lost Item
- Click "Report Lost" in navbar
- Fill in the form:
  - Item Name: Black Laptop Bag
  - Type: Bag
  - Color: Black
  - Location: Library
  - Date: Today's date
  - Description: Lost at library
  - Image: (optional, upload an image)
- Click "Submit Lost Item Report"
- You'll be redirected to Search page

### 3. Search Items
- Go to http://localhost:5173/search
- See all reported items
- Use filters to search by:
  - Name, color, description (search box)
  - Item Type (filter)
  - Location (filter)

### 4. Report a Found Item
- Click "Report Found" in navbar
- Fill similar form with status "found"
- Click "Submit Found Item Report"

## API Endpoints

Base URL: `http://localhost:5000/api`

### Authentication
- `POST /auth/signup` - Create new account
- `POST /auth/login` - Login to account
- `GET /auth/me` - Get current user (requires token)

### Items
- `GET /items` - Get all items with optional filters
- `GET /items/:id` - Get single item
- `POST /items` - Create new item (requires auth)
- `PATCH /items/:id` - Update item (requires auth, owner only)
- `DELETE /items/:id` - Delete item (requires auth, owner only)
- `GET /items/my-items` - Get user's items (requires auth)

## Troubleshooting

### Backend won't start
- Check if MongoDB is running: `mongod`
- Check if port 5000 is already in use
- Check `.env` file has correct MONGO_URI

### Frontend can't connect to backend
- Make sure backend is running on port 5000
- Check browser console for CORS errors
- Ensure API_BASE_URL in `src/utils/api.ts` is correct

### Items not appearing in search
- Check backend console for errors
- Verify MongoDB is running
- Make sure items were created successfully (check backend response)

### File uploads not working
- Check `backend/uploads/` folder exists
- Ensure file is an image (jpg, png, gif)
- Check browser console for errors

## Next Steps

1. Add admin dashboard to manage items
2. Add email notifications
3. Add user messaging system
4. Deploy to production (Render, Vercel, AWS, etc.)
5. Connect to MongoDB Atlas for cloud database
6. Add image upload to cloud storage (AWS S3, Cloudinary, etc.)

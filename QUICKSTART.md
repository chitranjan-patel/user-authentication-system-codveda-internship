# Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB running locally or MongoDB Atlas account
- Two terminal windows/tabs

## Step 1: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Verify .env file has correct MongoDB URI
# Default: MONGODB_URI=mongodb://localhost:27017/user_auth_db

# Start backend server
npm run dev
# Server should run on http://localhost:5000
```

## Step 2: Setup Frontend (in a new terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start frontend dev server
npm run dev
# Frontend should open at http://localhost:5173
```

## Step 3: Test the Application

1. **Register a new user:**
   - Fill in the registration form
   - Click "Register"
   - You should see a success message

2. **Login:**
   - Switch to login form
   - Enter your credentials
   - Click "Login"

3. **View Dashboard:**
   - After login, you'll see user information
   - This page is protected and requires authentication

4. **Logout:**
   - Click "Logout" button
   - You'll be redirected to login page

## Database Setup (Optional - if using local MongoDB)

1. **Install MongoDB Community Edition:**
   - Windows: Download from https://www.mongodb.com/try/download/community
   - Follow the installation wizard

2. **Start MongoDB:**
   ```bash
   # Windows (if MongoDB is installed as service, it auto-starts)
   mongod
   ```

3. **Verify Connection:**
   - Check backend console for "MongoDB Connected" message

## MongoDB Atlas Setup (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `.env` in backend:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>
   ```

## API Testing with Curl

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Get current user (replace TOKEN with actual JWT)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

## Common Issues & Solutions

**Issue:** MongoDB connection error
- **Solution:** Ensure MongoDB is running, check MONGODB_URI

**Issue:** CORS error
- **Solution:** Both servers must be running, check URLs

**Issue:** Port already in use
- **Solution:** Change PORT in .env or kill process using that port

**Issue:** npm install fails
- **Solution:** Delete node_modules and package-lock.json, try again

## Next Steps

- Read full README.md for detailed documentation
- Explore the code structure
- Add more features (password reset, email verification, etc.)
- Deploy to production

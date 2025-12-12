# User Authentication System

A complete user authentication system with JWT-based token management, built with Node.js/Express backend and React frontend.

## Features

- ✅ User Registration with email validation
- ✅ User Login with credential verification
- ✅ Password hashing with bcryptjs
- ✅ JWT-based authentication
- ✅ Protected routes (Private endpoints)
- ✅ User session management
- ✅ Logout functionality
- ✅ Responsive UI with React
- ✅ Error handling and validation
- ✅ CORS enabled for cross-origin requests

## Project Structure

```
Task2-UserAuthentication-EmptyProject/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   └── authController.js     # Auth logic (register, login, getMe, logout)
│   ├── middleware/
│   │   └── authMiddleware.js     # JWT verification middleware
│   ├── models/
│   │   └── User.js               # User schema with password hashing
│   ├── routes/
│   │   └── authRoutes.js         # Auth endpoints
│   ├── .env                      # Environment variables
│   ├── package.json
│   └── server.js                 # Express app setup
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AuthForm.jsx      # Login/Register form
    │   │   └── AuthForm.css
    │   ├── App.jsx               # Main component with routing logic
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── .env                      # Frontend environment variables
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with the following variables:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/user_auth_db
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Start MongoDB (if running locally):
```bash
mongod
```

5. Run the server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication Routes

All requests should include the `Content-Type: application/json` header.

#### 1. Register
- **POST** `/api/auth/register`
- **Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "userId",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "message": "User registered successfully"
}
```

#### 2. Login
- **POST** `/api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:** Same as Register

#### 3. Get Current User (Protected)
- **GET** `/api/auth/me`
- **Headers:**
```
Authorization: Bearer <token>
```
- **Response:**
```json
{
  "success": true,
  "user": {
    "_id": "userId",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### 4. Logout (Protected)
- **POST** `/api/auth/logout`
- **Headers:**
```
Authorization: Bearer <token>
```
- **Response:**
```json
{
  "success": true,
  "message": "User logged out successfully"
}
```

#### 5. Health Check
- **GET** `/api/health`
- **Response:**
```json
{
  "success": true,
  "message": "Server is running"
}
```

## Authentication Flow

1. **User registers** → Password is hashed with bcryptjs → User stored in MongoDB
2. **User logs in** → Credentials verified → JWT token generated
3. **Token sent to frontend** → Stored in localStorage
4. **Protected route request** → Token sent in Authorization header
5. **Middleware verifies token** → If valid, user data attached to request
6. **Response returned** → User can access protected resources

## Security Features

- **Password Hashing:** Bcryptjs with salt rounds (10)
- **JWT Authentication:** Token-based stateless authentication
- **Protected Routes:** Middleware checks JWT validity before allowing access
- **CORS:** Configured to allow requests from frontend
- **Environment Variables:** Sensitive data stored in .env files
- **Input Validation:** Email and password format validation
- **Error Handling:** Secure error messages without exposing sensitive info

## Usage Example

### Using the Frontend UI

1. Start both backend and frontend servers
2. Open `http://localhost:5173` in your browser
3. Click "Register" to create a new account
4. Enter name, email, and password
5. After successful registration, you'll be logged in automatically
6. To switch to login mode, click "Login"
7. Enter your credentials and log in
8. You'll see the dashboard with your user information
9. Click "Logout" to end the session

### Using cURL for API Testing

#### Register:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"pass123"}'
```

#### Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"pass123"}'
```

#### Access Protected Route:
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Technologies Used

### Backend
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT implementation
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **React Router** - Routing (can be extended)

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `401` - Unauthorized (invalid credentials or token)
- `404` - Not Found
- `500` - Server Error

## Deployment Considerations

1. **Environment Variables:** Update .env files for production
2. **JWT Secret:** Use a strong, random secret in production
3. **CORS:** Configure allowed origins for your deployment
4. **MongoDB:** Use MongoDB Atlas for managed hosting
5. **Frontend Build:** Run `npm run build` for production build
6. **API URL:** Update frontend .env with production API URL

## Future Enhancements

- Email verification
- Password reset functionality
- Refresh token implementation
- Role-based access control (RBAC)
- Two-factor authentication (2FA)
- Social authentication (Google, GitHub, etc.)
- Rate limiting
- User profile updates

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- For MongoDB Atlas, verify IP whitelist and credentials

### CORS Error
- Ensure backend CORS is configured correctly
- Check frontend API_URL in .env
- Verify backend server is running

### Token Invalid Error
- Clear localStorage and log in again
- Check JWT_SECRET matches on backend
- Verify token format in Authorization header

### Frontend can't connect to backend
- Check if backend server is running on port 5000
- Verify VITE_API_URL in frontend .env
- Check network connectivity

## License

MIT

## Support

For issues and questions, please create an issue in the repository.

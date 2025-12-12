# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication Headers
For protected endpoints, include the Authorization header:
```
Authorization: Bearer <jwt_token>
```

---

## Endpoints

### 1. User Registration

**Endpoint:** `POST /auth/register`

**Description:** Register a new user account

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Validation Rules:**
- `name`: Required, max 50 characters
- `email`: Required, valid email format, must be unique
- `password`: Required, minimum 6 characters

**Success Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTU5YzU4YjU2NzM5MDAxMmFiY2RlZiIsImlhdCI6MTcwNTE1OTI0MCwiZXhwIjoxNzA1NzY0MDQwfQ.xyz",
  "user": {
    "id": "65a59c58b56739001 2abcdef",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "message": "User registered successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "User already exists with that email"
}
```

---

### 2. User Login

**Endpoint:** `POST /auth/login`

**Description:** Authenticate user and receive JWT token

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Validation Rules:**
- `email`: Required, valid email format
- `password`: Required, minimum 6 characters

**Success Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1YTU5YzU4YjU2NzM5MDAxMmFiY2RlZiIsImlhdCI6MTcwNTE1OTI0MCwiZXhwIjoxNzA1NzY0MDQwfQ.xyz",
  "user": {
    "id": "65a59c58b56739001 2abcdef",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "message": "User logged in successfully"
}
```

**Error Responses:**

Bad Request (400):
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```

Unauthorized (401):
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 3. Get Current User (Protected)

**Endpoint:** `GET /auth/me`

**Description:** Get current authenticated user's information

**Headers Required:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "user": {
    "_id": "65a59c58b56739001 2abcdef",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:45.123Z",
    "updatedAt": "2024-01-15T10:30:45.123Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

---

### 4. User Logout (Protected)

**Endpoint:** `POST /auth/logout`

**Description:** Logout current user (invalidates token on client)

**Headers Required:**
```
Authorization: Bearer <jwt_token>
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User logged out successfully"
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

---

### 5. Health Check

**Endpoint:** `GET /health`

**Description:** Verify server is running

**Success Response (200):**
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful request |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid input or validation error |
| 401 | Unauthorized | Missing or invalid token |
| 404 | Not Found | Endpoint doesn't exist |
| 500 | Server Error | Internal server error |

---

## JWT Token Structure

The JWT token has three parts separated by dots:

```
header.payload.signature
```

**Example Decoded Payload:**
```json
{
  "id": "65a59c58b56739001 2abcdef",
  "iat": 1705159240,
  "exp": 1705764040
}
```

- `id`: User MongoDB ID
- `iat`: Issued at (timestamp)
- `exp`: Expiration time (timestamp)

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "message": "Descriptive error message"
}
```

---

## CURL Examples

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Current User
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Logout
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

### Health Check
```bash
curl -X GET http://localhost:5000/api/health
```

---

## Request Examples with JavaScript/Fetch

### Register
```javascript
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123'
  })
})
.then(res => res.json())
.then(data => {
  if (data.success) {
    localStorage.setItem('authToken', data.token);
    console.log('Registered successfully');
  }
})
```

### Login
```javascript
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    email: 'john@example.com',
    password: 'password123'
  })
})
.then(res => res.json())
.then(data => {
  if (data.success) {
    localStorage.setItem('authToken', data.token);
    console.log('Logged in successfully');
  }
})
```

### Get Current User
```javascript
const token = localStorage.getItem('authToken');

fetch('http://localhost:5000/api/auth/me', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})
.then(res => res.json())
.then(data => {
  console.log('Current user:', data.user);
})
```

---

## Rate Limiting Notes

Currently, the API does not have rate limiting. For production, consider implementing:
- Request rate limiting per IP
- Request rate limiting per user ID
- Exponential backoff for repeated failed login attempts

---

## Security Notes

1. **Always use HTTPS in production**
2. **Never expose JWT tokens in URLs or logs**
3. **Store tokens securely on the client (httpOnly cookies are safer than localStorage)**
4. **Validate all inputs on the backend**
5. **Use CORS appropriately**
6. **Implement refresh tokens for long sessions**
7. **Log authentication attempts for security monitoring**

---

## Webhook/Event Support

Currently not implemented. For future development:
- User registration event
- Login event
- Password change event
- Logout event

---

## Pagination

Not applicable for current API endpoints. May be added for user listing in future.

---

## Versioning

Current API Version: **v1**
Base URL: `http://localhost:5000/api`

Future versions may use:
- `http://localhost:5000/api/v2`

---

## Support

For API issues, check:
1. Backend server is running
2. MongoDB is connected
3. Correct JWT token is being used
4. Request headers are correct
5. Request body format is valid

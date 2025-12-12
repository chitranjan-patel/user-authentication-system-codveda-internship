# Testing Guide

## Manual Testing Checklist

### Prerequisites
- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:5173
- [ ] MongoDB running and accessible

---

## UI Testing

### Registration Flow
1. [ ] Open http://localhost:5173
2. [ ] Verify "Register" tab is available
3. [ ] Click on "Register" button/link if on login tab
4. [ ] Enter name: "Test User"
5. [ ] Enter email: "testuser@example.com"
6. [ ] Enter password: "password123"
7. [ ] Click "Register" button
8. [ ] Verify success message appears
9. [ ] Verify user is automatically logged in
10. [ ] Verify dashboard displays with user info
11. [ ] [ ] Name matches entered name
12. [ ] [ ] Email matches entered email
13. [ ] [ ] User ID is shown

### Login Flow
1. [ ] Click "Logout" button on dashboard
2. [ ] Verify login form appears
3. [ ] Verify you're on login tab
4. [ ] Enter email: "testuser@example.com"
5. [ ] Enter password: "password123"
6. [ ] Click "Login" button
7. [ ] Verify success message appears
8. [ ] Verify dashboard appears with user info
9. [ ] Verify token is stored in localStorage
   - Open DevTools > Application > Local Storage
   - Check for "authToken" key

### Session Persistence
1. [ ] While logged in, refresh the page (F5)
2. [ ] Verify you stay logged in (dashboard appears)
3. [ ] Verify user info is still displayed
4. [ ] Close browser tab and reopen
5. [ ] Verify you're still logged in

### Logout Flow
1. [ ] Click "Logout" button
2. [ ] Verify login form appears
3. [ ] Verify localStorage is cleared
   - Open DevTools > Application > Local Storage
   - Verify "authToken" is removed

---

## Error Handling Testing

### Registration Errors
1. [ ] Register with existing email
   - Expected: Error message "User already exists with that email"
2. [ ] Register with invalid email format
   - Expected: Email validation error
3. [ ] Register with short password (< 6 chars)
   - Expected: Password validation error
4. [ ] Register with empty fields
   - Expected: Required field validation errors

### Login Errors
1. [ ] Login with non-existent email
   - Expected: "Invalid credentials" message
2. [ ] Login with wrong password
   - Expected: "Invalid credentials" message
3. [ ] Login with empty email
   - Expected: Required field validation
4. [ ] Login with empty password
   - Expected: Required field validation

### Network Errors
1. [ ] Stop backend server
2. [ ] Try to register
   - Expected: Network error message
3. [ ] Try to login
   - Expected: Network error message

---

## API Testing with CURL

### 1. Health Check
```bash
curl -X GET http://localhost:5000/api/health
```
Expected Response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### 2. Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```
Expected Response (201):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "message": "User registered successfully"
}
```

### 3. Register with Existing Email (Error Test)
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```
Expected Response (400):
```json
{
  "success": false,
  "message": "User already exists with that email"
}
```

### 4. Login User
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```
Expected Response (200):
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com"
  },
  "message": "User logged in successfully"
}
```

### 5. Login with Wrong Password (Error Test)
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "wrongpassword"
  }'
```
Expected Response (401):
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### 6. Get Current User (Protected Route)
```bash
# Replace TOKEN with actual JWT from login response
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```
Expected Response (200):
```json
{
  "success": true,
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:45.123Z",
    "updatedAt": "2024-01-15T10:30:45.123Z"
  }
}
```

### 7. Access Protected Route Without Token (Error Test)
```bash
curl -X GET http://localhost:5000/api/auth/me
```
Expected Response (401):
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 8. Access Protected Route with Invalid Token (Error Test)
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer INVALID_TOKEN"
```
Expected Response (401):
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 9. Logout (Protected Route)
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer TOKEN"
```
Expected Response (200):
```json
{
  "success": true,
  "message": "User logged out successfully"
}
```

---

## Database Testing

### Verify User in MongoDB

#### Using MongoDB Compass
1. [ ] Open MongoDB Compass
2. [ ] Connect to `mongodb://localhost:27017`
3. [ ] Navigate to `user_auth_db` database
4. [ ] Open `users` collection
5. [ ] [ ] Verify registered user exists
6. [ ] [ ] Verify password is hashed (not readable)
7. [ ] [ ] Verify email is stored
8. [ ] [ ] Verify timestamps are present

#### Using MongoDB Shell
```bash
# Connect to MongoDB
mongosh

# Use the database
use user_auth_db

# Find all users
db.users.find()

# Find user by email
db.users.findOne({ email: "john@example.com" })

# Check password is hashed
db.users.findOne({ email: "john@example.com" }).password
# Should show: $2a$10$... (bcrypt hash)
```

---

## Browser DevTools Testing

### Check LocalStorage
1. [ ] Open DevTools (F12)
2. [ ] Go to Application > Local Storage
3. [ ] Select http://localhost:5173
4. [ ] After login, verify `authToken` exists
5. [ ] Token value should be JWT format (header.payload.signature)
6. [ ] After logout, verify `authToken` is removed

### Check Network Tab
1. [ ] Open DevTools > Network tab
2. [ ] Register new user
3. [ ] Verify POST request to `/api/auth/register`
4. [ ] Status should be 201 (Created)
5. [ ] Response contains token
6. [ ] Login user
7. [ ] Verify POST request to `/api/auth/login`
8. [ ] Status should be 200 (OK)
9. [ ] Access protected route
10. [ ] Verify GET request to `/api/auth/me`
11. [ ] Authorization header should be `Bearer TOKEN`

### Check Console
1. [ ] Open DevTools > Console
2. [ ] No error messages should appear
3. [ ] Try to trigger errors (wrong password, etc.)
4. [ ] Verify error messages displayed to user

---

## Performance Testing

### Load Testing (Optional)
```bash
# Using Apache Bench (ab)
# Test registration endpoint
ab -n 100 -c 10 -p payload.json -T application/json \
  http://localhost:5000/api/auth/register

# Test login endpoint
ab -n 100 -c 10 -p login.json -T application/json \
  http://localhost:5000/api/auth/login
```

### Response Time Testing
1. [ ] Check Network tab > /register
   - Should be < 500ms
2. [ ] Check Network tab > /login
   - Should be < 200ms
3. [ ] Check Network tab > /me
   - Should be < 100ms

---

## Security Testing

### Test Password Hashing
1. [ ] Register user with password "test123"
2. [ ] Check MongoDB, password should be hashed
3. [ ] Hash should start with `$2a$10$`
4. [ ] Hash should be different each time (different salt)

### Test JWT Token
1. [ ] Copy JWT from login response
2. [ ] Go to https://jwt.io
3. [ ] Paste token in debugger
4. [ ] Verify payload contains user ID
5. [ ] Verify signature is valid (with secret from .env)

### Test CORS
1. [ ] With backend running on :5000
2. [ ] Request from different port/domain
3. [ ] Verify CORS headers in response
4. [ ] `Access-Control-Allow-Origin` should be present

### Test Protected Routes
1. [ ] Try accessing /me without token - Should fail
2. [ ] Try accessing /me with invalid token - Should fail
3. [ ] Try accessing /me with expired token - Should fail
4. [ ] Try accessing /me with valid token - Should succeed

---

## Regression Testing

After making any changes:

- [ ] User can register
- [ ] User can login
- [ ] User can access dashboard
- [ ] User can logout
- [ ] Token persists across refresh
- [ ] Invalid credentials are rejected
- [ ] Database stores data correctly
- [ ] No console errors appear
- [ ] UI displays correctly
- [ ] Forms validate input
- [ ] Error messages display
- [ ] Success messages display

---

## Test Data

### Valid Test Accounts
```
User 1:
Email: test1@example.com
Password: password123

User 2:
Email: test2@example.com
Password: password456

User 3:
Email: test3@example.com
Password: securePass789
```

### Invalid Test Data
```
Invalid Emails:
- notanemail
- @example.com
- test@
- test..@example.com

Invalid Passwords:
- 12345 (too short)
- "" (empty)

Invalid Combinations:
- Correct email, wrong password
- Wrong email, correct password
- Existing email, new password
```

---

## Quick Test Sequence

1. **Clean Start**
   - Clear browser localStorage
   - Restart backend and frontend

2. **Registration Test**
   - Register new user
   - Verify success message
   - Verify dashboard appears

3. **Persistence Test**
   - Refresh page
   - Verify still logged in

4. **Logout Test**
   - Click logout
   - Verify login form appears

5. **Login Test**
   - Login with same credentials
   - Verify dashboard appears

6. **Error Test**
   - Try wrong password
   - Verify error message

7. **Protected Route Test**
   - Logout
   - Try direct access via API
   - Verify 401 error

---

## Known Test Results

✅ Registration with valid data - PASS
✅ Registration with duplicate email - PASS
✅ Login with valid credentials - PASS
✅ Login with wrong password - PASS
✅ Access protected route with token - PASS
✅ Access protected route without token - PASS
✅ Token persistence across refresh - PASS
✅ Logout clears token - PASS
✅ Password is hashed in database - PASS
✅ CORS headers present - PASS

---

## Troubleshooting

| Issue | Check |
|-------|-------|
| 401 errors | Is token in localStorage? Is it valid? |
| 404 errors | Are all servers running? Are URLs correct? |
| CORS errors | Is backend running? Is origin allowed? |
| Register fails | Is email unique? Is MongoDB connected? |
| Login fails | Is user in database? Is password correct? |
| Hashing issues | Is bcryptjs installed? |
| Token issues | Is JWT_SECRET set in .env? |

---

## Report Template

```
Test Date: _______________
Tester: ___________________
Environment: Backend _____ Frontend _____

Test Case: _________________________________
Expected Result: __________________________
Actual Result: ____________________________
Status: PASS [ ] FAIL [ ] BLOCKED [ ]
Comments: _________________________________

Bugs Found:
1. _______________________________________
2. _______________________________________

Overall Result: PASS [ ] FAIL [ ]
```

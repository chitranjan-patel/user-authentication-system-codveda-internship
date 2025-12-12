# Architecture & Design Documentation

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  App.jsx (Main Component)                            │  │
│  │  ├── AuthForm Component (Login/Register)            │  │
│  │  └── Dashboard (Protected)                           │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                   │
│                    Axios HTTP Calls                         │
│                          │                                   │
└──────────────────────────┼──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              CORS Gateway / HTTP Protocol                   │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend (Express)                         │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Routes (/api/auth/*)                                │  │
│  │  ├── POST /register                                  │  │
│  │  ├── POST /login                                     │  │
│  │  ├── GET /me (Protected)                             │  │
│  │  └── POST /logout (Protected)                        │  │
│  └──────────────────────────────────────────────────────┘  │
│                          │                                   │
│  ┌──────────────────────┴──────────────────────────────┐   │
│  │                                                     │   │
│  ▼                                                     ▼   │
│  Controllers (Business Logic)         Middleware (JWT Check)
│  ├── register()                        ├── protect()
│  ├── login()                           └── Token Verification
│  ├── getMe()                                │
│  └── logout()                               │
│         │                                   │
│         └───────────────┬───────────────────┘
│                         │
│  ┌──────────────────────┴──────────────────────────────┐   │
│  │           Models (Mongoose Schema)                   │   │
│  │  ├── User Schema                                     │   │
│  │  │  ├── name: String                                 │   │
│  │  │  ├── email: String (Unique)                       │   │
│  │  │  ├── password: String (Hashed)                    │   │
│  │  │  └── timestamps                                   │   │
│  │  └── Methods                                         │   │
│  │     └── matchPassword()                              │   │
│  └──────────────────────────────────────────────────────┘  │
│                         │                                   │
└─────────────────────────┼──────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│              MongoDB (Database)                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  users collection                                    │  │
│  │  {                                                   │  │
│  │    _id: ObjectId,                                    │  │
│  │    name: String,                                     │  │
│  │    email: String,                                    │  │
│  │    password: HashedString,                           │  │
│  │    createdAt: DateTime,                              │  │
│  │    updatedAt: DateTime                               │  │
│  │  }                                                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Authentication Flow Diagram

```
User Registration:
┌─────────────────────────────────────────────────────────────┐
│ 1. User fills registration form (name, email, password)    │
│                        │                                    │
│                        ▼                                    │
│ 2. Frontend validates input (client-side)                  │
│                        │                                    │
│                        ▼                                    │
│ 3. POST /api/auth/register with form data                  │
│                        │                                    │
│                        ▼                                    │
│ 4. Backend validates input (server-side)                   │
│                        │                                    │
│                        ▼                                    │
│ 5. Check if user with email already exists                 │
│                        │                                    │
│            ┌───────────┴───────────┐                       │
│            │                       │                       │
│            ▼                       ▼                       │
│        YES: Error              NO: Continue                │
│                                    │                       │
│                                    ▼                       │
│                    6. Hash password with bcryptjs          │
│                        (salt rounds: 10)                   │
│                                    │                       │
│                                    ▼                       │
│                    7. Create user in MongoDB               │
│                                    │                       │
│                                    ▼                       │
│                    8. Generate JWT token                   │
│                                    │                       │
│                                    ▼                       │
│                    9. Return token and user data           │
│                                    │                       │
│                                    ▼                       │
│          10. Frontend stores token in localStorage         │
│                                    │                       │
│                                    ▼                       │
│                    11. Redirect to dashboard               │
└─────────────────────────────────────────────────────────────┘

User Login:
┌─────────────────────────────────────────────────────────────┐
│ 1. User enters email and password                          │
│                        │                                    │
│                        ▼                                    │
│ 2. Frontend validates input                                │
│                        │                                    │
│                        ▼                                    │
│ 3. POST /api/auth/login with credentials                  │
│                        │                                    │
│                        ▼                                    │
│ 4. Backend validates input                                │
│                        │                                    │
│                        ▼                                    │
│ 5. Query MongoDB for user by email                        │
│                        │                                    │
│            ┌───────────┴────────────┐                     │
│            │                        │                     │
│            ▼                        ▼                      │
│        Not Found: Error         User Found                │
│                                     │                      │
│                                     ▼                      │
│                    6. Compare entered password with hash   │
│                        using bcryptjs.compare()           │
│                        │                                   │
│            ┌───────────┴────────────┐                    │
│            │                        │                    │
│            ▼                        ▼                     │
│        No Match: Error          Match: Success            │
│                                     │                     │
│                                     ▼                     │
│                    7. Generate JWT token                  │
│                        (expires: 7 days)                  │
│                                     │                     │
│                                     ▼                     │
│                    8. Return token and user data          │
│                                     │                     │
│                                     ▼                     │
│          9. Frontend stores token in localStorage        │
│                                     │                     │
│                                     ▼                     │
│                    10. Redirect to dashboard              │
└─────────────────────────────────────────────────────────────┘

Protected Route Access (Get Current User):
┌─────────────────────────────────────────────────────────────┐
│ 1. Frontend makes GET request to /api/auth/me             │
│    with "Authorization: Bearer <token>" header            │
│                        │                                    │
│                        ▼                                    │
│ 2. Backend receives request                               │
│                        │                                    │
│                        ▼                                    │
│ 3. Middleware (protect) intercepts request                │
│                        │                                    │
│                        ▼                                    │
│ 4. Extract token from Authorization header                │
│                        │                                    │
│            ┌───────────┴────────────┐                     │
│            │                        │                     │
│            ▼                        ▼                      │
│        No Token: 401 Error      Token Found               │
│                                     │                      │
│                                     ▼                      │
│                    5. Verify JWT token signature          │
│                        using JWT_SECRET                   │
│                                     │                      │
│            ┌───────────┴────────────┐                    │
│            │                        │                    │
│            ▼                        ▼                     │
│        Invalid: 401 Error       Valid: Success            │
│                                     │                     │
│                                     ▼                     │
│                6. Decode token and attach user info       │
│                        to request object                  │
│                                     │                     │
│                                     ▼                     │
│                    7. Call next() to continue            │
│                                     │                     │
│                                     ▼                     │
│                    8. Controller retrieves user data       │
│                        from MongoDB using user ID         │
│                                     │                     │
│                                     ▼                     │
│                    9. Return user information             │
└─────────────────────────────────────────────────────────────┘
```

## Technology Decisions

### Backend Framework: Express.js
- **Why:** Lightweight, flexible, large ecosystem
- **Alternatives considered:** Fastify, Hapi
- **Decision rationale:** Most popular, best community support, extensive middleware

### Database: MongoDB
- **Why:** Flexible schema, document-based, scalable
- **Alternatives considered:** PostgreSQL, MySQL
- **Decision rationale:** Better for rapid development, schema flexibility

### ORM: Mongoose
- **Why:** Elegant MongoDB object modeling
- **Alternatives considered:** Raw MongoDB driver, TypeORM
- **Decision rationale:** Schema validation, hooks, middleware support

### Password Hashing: bcryptjs
- **Why:** Industry standard, secure, adaptive cost
- **Alternatives considered:** argon2, scrypt
- **Decision rationale:** Good balance of security and performance

### JWT vs Sessions
- **Chosen:** JWT (Stateless)
- **Why:**
  - Stateless (no server-side session storage needed)
  - Scalable (works well with microservices)
  - Mobile-friendly
  - CORS-friendly
  - Self-contained (token contains user info)
- **Trade-offs:**
  - Cannot immediately invalidate tokens
  - Larger overhead per request
  - Token size increases with claims

### Frontend Framework: React
- **Why:** Component-based, large ecosystem, best-in-class DX
- **Alternatives considered:** Vue, Svelte
- **Decision rationale:** Industry standard, extensive libraries

### Build Tool: Vite
- **Why:** Fast HMR, optimized builds, modern tooling
- **Alternatives considered:** Webpack, Parcel
- **Decision rationale:** Best development experience, fast builds

### HTTP Client: Axios
- **Why:** Promise-based, great API, request/response interceptors
- **Alternatives considered:** Fetch API, Got
- **Decision rationale:** Browser-friendly, excellent documentation

## Security Decisions

### Password Hashing
```
Plain Password → SHA-256 (NO!) → Store
Plain Password → bcrypt (salt + hash) → Store ✓
```
- **Salt rounds: 10** balances security and performance
- Hashes change every time (due to random salt)
- Even with database breach, passwords remain secure

### JWT Token Storage
```
Best:    httpOnly cookies (HTTP-only, Secure flags)
Good:    sessionStorage (cleared when browser closes)
Okay:    localStorage (persists across sessions)
Bad:     URL parameters, plaintext logs
```
Currently using localStorage for simplicity. Production should use httpOnly cookies.

### CORS Configuration
```javascript
// Only allow requests from specific origin
cors({
  origin: 'http://localhost:5173',
  credentials: true
})
```
Prevents CSRF attacks and unauthorized access from other domains.

### Password Requirements
- Minimum 6 characters
- For production, recommend:
  - Minimum 8-12 characters
  - Mix of uppercase, lowercase, numbers, special characters
  - Check against common password lists

## Data Flow

### Registration
```
User Input
    ↓
Form Validation (Client)
    ↓
HTTP Request (POST /register)
    ↓
Input Validation (Server)
    ↓
Check Email Exists
    ↓
Hash Password (bcryptjs)
    ↓
Create User (MongoDB)
    ↓
Generate JWT
    ↓
Return Token + User
    ↓
Store Token (localStorage)
    ↓
Redirect to Dashboard
```

### Login
```
User Credentials
    ↓
Form Validation (Client)
    ↓
HTTP Request (POST /login)
    ↓
Input Validation (Server)
    ↓
Find User by Email (MongoDB)
    ↓
Compare Password (bcryptjs)
    ↓
Generate JWT
    ↓
Return Token + User
    ↓
Store Token (localStorage)
    ↓
Redirect to Dashboard
```

### Protected Route Access
```
User Request to /me
    ↓
Extract Token from Header
    ↓
Verify JWT Signature
    ↓
Decode Token (Get User ID)
    ↓
Fetch User from MongoDB
    ↓
Return User Data
```

## Error Handling Strategy

### Client-Side
1. Form validation before submission
2. Display user-friendly error messages
3. Handle network errors gracefully
4. Show loading states during requests

### Server-Side
1. Input validation (email format, password length, etc.)
2. Business logic validation (user exists, credentials match)
3. Try-catch blocks for unexpected errors
4. Consistent error response format
5. Logging (optional for debugging)

## Performance Considerations

### Database Queries
- Index on `email` field (unique, frequently queried)
- Use `select: false` for password field (not sent unless needed)
- Lean queries where applicable

### JWT Claims
- Keep payload small (only include necessary data)
- 7-day expiration balances security and UX
- Consider refresh tokens for extended sessions

### Frontend Optimization
- Code splitting (Vite)
- Lazy loading of components
- Efficient state management
- Minimal re-renders

## Scalability Considerations

### Horizontal Scaling
- Stateless design (JWT) allows multiple server instances
- MongoDB connection pooling
- Load balancer in front of multiple backend instances

### Database
- MongoDB connection pooling
- Indexing on frequently queried fields
- Consider sharding for large datasets

### Caching
- Redis for session caching (future)
- Client-side caching of user data (future)

## Monitoring & Logging

### Recommended Additions
```javascript
// Request logging
app.use(morgan(':method :url :status :response-time ms'));

// Error tracking
// Sentry, LogRocket, or similar

// Performance monitoring
// New Relic, DataDog, or similar
```

## Testing Strategy

### Unit Tests
- Password hashing verification
- JWT token generation
- Input validation

### Integration Tests
- Full registration flow
- Full login flow
- Protected route access

### E2E Tests
- User registration and login
- Session persistence
- Logout functionality

## Deployment Architecture

```
┌─────────────────────────┐
│   CDN / Static Files    │
│  (Frontend build dist/) │
└────────────┬────────────┘
             │
┌────────────┴────────────┐
│   Load Balancer / WAF   │
└────────────┬────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
┌─────────────────────────┐
│  Backend Instances      │
│  (Multiple nodes)       │
└────────────┬────────────┘
             │
┌────────────┴──────────────────┐
│  MongoDB Replica Set / Atlas   │
│  (Managed Database)            │
└────────────────────────────────┘
```

## Future Enhancements

### Phase 2
- Email verification
- Password reset with email link
- Refresh token rotation
- Two-factor authentication

### Phase 3
- OAuth2/OpenID Connect
- Social login (Google, GitHub)
- Role-based access control (RBAC)
- API rate limiting

### Phase 4
- Audit logging
- Security event monitoring
- Geo-location tracking
- Device management

## Compliance & Standards

- **OWASP Top 10:** Protection against common vulnerabilities
- **GDPR:** User data handling (future: add privacy controls)
- **CCPA:** California privacy (future)
- **PCI DSS:** If handling payments (future)

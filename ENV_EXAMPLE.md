# Environment Variables Reference

## Backend (.env)

```
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/user_auth_db

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

## Frontend (.env)

```
# API Configuration
VITE_API_URL=http://localhost:5000/api
```

## Production Recommendations

For production deployment, update these values:

**Backend:**
```
PORT=<production_port>
NODE_ENV=production
MONGODB_URI=<mongodb_atlas_uri>
JWT_SECRET=<strong_random_secret>
FRONTEND_URL=<your_domain>
```

**Frontend:**
```
VITE_API_URL=https://api.yourdomain.com/api
```

## Security Notes

1. Never commit .env files to version control
2. Use strong JWT_SECRET in production (min 32 characters)
3. Keep MongoDB credentials secure
4. Use HTTPS in production
5. Enable MongoDB IP whitelist in Atlas
6. Set appropriate CORS origins

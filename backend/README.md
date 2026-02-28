# Clinic Management System - Backend

A complete backend API for a clinic management system with role-based access control, JWT authentication, and MongoDB integration.

## Features

- **JWT Authentication**: Secure token-based authentication
- **Role-Based Authorization**: Support for 4 different roles
  - Admin
  - Doctor
  - Receptionist
  - Patient
- **MongoDB Integration**: Using Mongoose for data modeling
- **Password Hashing**: Bcryptjs for secure password storage
- **CORS Support**: Cross-origin resource sharing enabled
- **Environment Configuration**: Dotenv for environment variables

## Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure MongoDB is running on your system or update the `MONGODB_URI` in `.env`

3. Update `.env` with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/clinic-management
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

## Running the Server

### Development (with auto-reload):
```bash
npm run dev
```

### Production:
```bash
npm start
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### Authentication Routes (`/api/auth`)

#### Register User
- **POST** `/api/auth/register`
- **Access**: Public
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Patient" // optional, defaults to Patient
}
```
- **Response**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token_here",
  "user": { /* user object */ }
}
```

#### Login User
- **POST** `/api/auth/login`
- **Access**: Public
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "User logged in successfully",
  "token": "jwt_token_here",
  "user": { /* user object */ }
}
```

#### Get Current User
- **GET** `/api/auth/me`
- **Access**: Private (requires valid JWT token)
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
```json
{
  "success": true,
  "user": { /* current user object */ }
}
```

#### Health Check
- **GET** `/api/health`
- **Access**: Public
- **Response**:
```json
{
  "success": true,
  "message": "Server is running"
}
```

## Middleware

### Authentication Middleware (`middleware/auth.js`)
Verifies JWT token and attaches user information to request object.

Usage:
```javascript
const auth = require('./middleware/auth');
router.get('/protected-route', auth, controller);
```

### Authorization Middleware (`middleware/authorize.js`)
Checks if user has required role(s).

Usage:
```javascript
const authorize = require('./middleware/authorize');
const auth = require('./middleware/auth');

router.get('/admin-only', auth, authorize('Admin'), controller);
router.get('/doctors-and-admin', auth, authorize('Admin', 'Doctor'), controller);
```

## Project Structure

```
backend/
├── config/
│   └── db.js              # Database connection
├── middleware/
│   ├── auth.js            # JWT authentication
│   └── authorize.js       # Role-based authorization
├── models/
│   └── User.js            # User schema and model
├── routes/
│   └── auth.js            # Authentication routes
├── utils/
│   └── tokenUtils.js      # JWT token generation/verification
├── .env                   # Environment variables
├── server.js              # Main server file
└── package.json           # Dependencies
```

## User Roles

1. **Admin**: Full system access
2. **Doctor**: Can manage appointments, view patient records
3. **Receptionist**: Can manage appointments, patient registrations
4. **Patient**: Can view own appointments, medical records

## Security Notes

- Change the `JWT_SECRET` in production to a strong, random string
- Never commit `.env` file to version control
- Use HTTPS in production
- Implement rate limiting for production
- Consider adding refresh tokens for better security

## Next Steps

Ready for implementation:
1. Patient Management routes
2. Doctor Management routes
3. Receptionist routes
4. Appointment Management
5. Medical Records system
6. Additional CRUD operations

Just let me know what to implement next!

# Clinic Management System - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Routes (`/auth`)

### 1. Register User
**POST** `/auth/register`
- **Access**: Public
- **Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Patient" // optional (Admin, Doctor, Receptionist, Patient)
}
```
- **Response** (201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token",
  "user": { /* user object */ }
}
```

### 2. Login User
**POST** `/auth/login`
- **Access**: Public
- **Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response** (200):
```json
{
  "success": true,
  "message": "User logged in successfully",
  "token": "jwt_token",
  "user": { /* user object */ }
}
```

### 3. Get Current User
**GET** `/auth/me`
- **Access**: Private (All roles)
- **Response** (200):
```json
{
  "success": true,
  "user": { /* current user object */ }
}
```

---

## Admin Routes (`/admin`)

**All routes require Admin role**

### 1. Doctor Management

#### Get All Doctors
**GET** `/admin/doctors`
- **Response**: Array of doctors with user details

#### Create Doctor
**POST** `/admin/doctors`
- **Request Body**:
```json
{
  "name": "Dr. Smith",
  "email": "smith@hospital.com",
  "password": "password123",
  "specialization": "Cardiology",
  "licenseNumber": "LIC123456",
  "experience": 5,
  "phone": "+1234567890"
}
```

#### Update Doctor
**PUT** `/admin/doctors/:id`
- **Request Body**: (All fields optional)
```json
{
  "specialization": "Cardiology",
  "licenseNumber": "LIC123456",
  "experience": 5,
  "phone": "+1234567890",
  "isVerified": true
}
```

#### Delete Doctor
**DELETE** `/admin/doctors/:id`

### 2. Receptionist Management

#### Get All Receptionists
**GET** `/admin/receptionists`

#### Create Receptionist
**POST** `/admin/receptionists`
- **Request Body**:
```json
{
  "name": "Jane Doe",
  "email": "jane@hospital.com",
  "password": "password123",
  "employeeId": "EMP001",
  "phone": "+1234567890",
  "department": "Front Desk",
  "shift": "Morning" // (Morning, Evening, Night)
}
```

### 3. Subscription Plans

#### Get All Plans
**GET** `/admin/subscription-plans`

#### Create Plan
**POST** `/admin/subscription-plans`
- **Request Body**:
```json
{
  "name": "Premium Plan",
  "description": "Complete clinic management",
  "price": 99.99,
  "validity": 365,
  "features": ["All features"],
  "maxAppointments": 1000,
  "maxDoctors": 10
}
```

### 4. Analytics & Monitoring

#### Get System Analytics
**GET** `/admin/analytics`
- **Response**:
```json
{
  "success": true,
  "data": {
    "totalUsers": 100,
    "totalAppointments": 500,
    "completedAppointments": 450,
    "totalDoctors": 10,
    "totalPatients": 80,
    "appointmentCompletionRate": "90%"
  }
}
```

#### Get System Usage
**GET** `/admin/system-usage`
- **Response**:
```json
{
  "success": true,
  "data": {
    "activeUsers": 50,
    "inactiveUsers": 50,
    "appointmentsToday": 15,
    "totalAppointmentsPending": 45
  }
}
```

---

## Doctor Routes (`/doctor`)

**All routes require Doctor role**

### 1. Appointments

#### Get Doctor Appointments
**GET** `/doctor/appointments`
- **Response**: Array of appointments for the doctor

### 2. Patient History

#### Get Patient History
**GET** `/doctor/patient-history/:patientId`
- **Response**:
```json
{
  "success": true,
  "data": {
    "patient": { /* patient object */ },
    "appointments": 5,
    "diagnoses": 3,
    "prescriptions": 4,
    "medicalHistory": {
      "appointments": [ /* array */ ],
      "diagnoses": [ /* array */ ],
      "prescriptions": [ /* array */ ]
    }
  }
}
```

### 3. Diagnosis

#### Add Diagnosis
**POST** `/doctor/diagnosis`
- **Request Body**:
```json
{
  "appointmentId": "appointment_id",
  "patientId": "patient_id",
  "diagnosis": "Hypertension",
  "symptoms": ["High BP", "Headache"],
  "severity": "Moderate", // (Mild, Moderate, Severe)
  "treatmentPlan": "Medication and lifestyle changes",
  "followUpDate": "2026-03-28",
  "notes": "Follow-up required"
}
```

### 4. Prescription

#### Write Prescription
**POST** `/doctor/prescription`
- **Request Body**:
```json
{
  "appointmentId": "appointment_id",
  "patientId": "patient_id",
  "medicines": [
    {
      "name": "Aspirin",
      "dosage": "500mg",
      "frequency": "Twice daily",
      "duration": "7 days",
      "instructions": "Take with food"
    }
  ],
  "diagnosis": "Hypertension",
  "notes": "Follow diet restrictions",
  "expiryDate": "2026-03-28"
}
```

### 5. Analytics

#### Get Doctor Analytics
**GET** `/doctor/analytics`
- **Response**:
```json
{
  "success": true,
  "data": {
    "totalAppointments": 100,
    "completedAppointments": 90,
    "cancelledAppointments": 5,
    "totalPatientsServed": 50,
    "completionRate": "90%"
  }
}
```

---

## Receptionist Routes (`/receptionist`)

**All routes require Receptionist role**

### 1. Patient Registration

#### Register New Patient
**POST** `/receptionist/register-patient`
- **Request Body**:
```json
{
  "name": "John Patient",
  "email": "patient@email.com",
  "password": "password123",
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "Male", // (Male, Female, Other)
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "allergies": ["Penicillin"],
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "+0987654321",
    "relation": "Sister"
  }
}
```

### 2. Appointment Booking

#### Book Appointment
**POST** `/receptionist/book-appointment`
- **Request Body**:
```json
{
  "patientId": "patient_id",
  "doctorId": "doctor_id",
  "appointmentDate": "2026-03-15",
  "timeSlot": "10:00 AM - 10:30 AM",
  "reason": "Regular checkup"
}
```

### 3. Patient Management

#### Update Patient Info
**PUT** `/receptionist/patient/:patientId`
- **Request Body**: (All fields optional)
```json
{
  "phone": "+1234567890",
  "address": "456 Oak St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10002",
  "allergies": ["Penicillin", "Ibuprofen"],
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "+0987654321",
    "relation": "Sister"
  }
}
```

### 4. Schedule Management

#### Get Appointment Schedule
**GET** `/receptionist/appointments?date=2026-03-15`
- **Query Params**:
  - `date` (optional): Filter by specific date
- **Response**: Array of appointments

#### Cancel Appointment
**PUT** `/receptionist/appointment/:appointmentId/cancel`
- **Response**: Updated appointment with Cancelled status

---

## Patient Routes (`/patient`)

**All routes require Patient role**

### 1. Profile Management

#### Get Patient Profile
**GET** `/patient/profile`
- **Response**: Patient profile object

#### Update Patient Profile
**PUT** `/patient/profile`
- **Request Body**: (All fields optional)
```json
{
  "phone": "+1234567890",
  "dateOfBirth": "1990-01-01",
  "gender": "Male",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "zipCode": "10001",
  "allergies": ["Penicillin"],
  "emergencyContact": {
    "name": "Jane Doe",
    "phone": "+0987654321",
    "relation": "Sister"
  }
}
```

### 2. Appointments

#### Get Appointment History
**GET** `/patient/appointments`
- **Response**: Array of all patient appointments

#### Get Upcoming Appointments
**GET** `/patient/appointments/upcoming`
- **Response**: Array of scheduled future appointments

### 3. Prescriptions

#### Get Prescriptions
**GET** `/patient/prescriptions`
- **Response**: Array of prescriptions

#### Download Prescription PDF
**GET** `/patient/prescription/:prescriptionId/download`
- **Response**:
```json
{
  "success": true,
  "message": "Prescription PDF generated",
  "data": {
    "prescription": { /* prescription object */ },
    "pdfContent": "Formatted prescription text"
  }
}
```

---

## Health Check

### Server Status
**GET** `/health`
- **Access**: Public
- **Response**:
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## Error Responses

All endpoints return appropriate error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token provided, authorization denied"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied for role: Patient"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Doctor not found"
}
```

### 409 Conflict
```json
{
  "success": false,
  "message": "User already exists with this email"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error fetching doctors",
  "error": "error details"
}
```

---

## Role-Based Access Control Summary

| Resource | Admin | Doctor | Receptionist | Patient |
|----------|-------|--------|--------------|---------|
| Manage Doctors | ✓ | ✗ | ✗ | ✗ |
| Manage Receptionists | ✓ | ✗ | ✗ | ✗ |
| Subscription Plans | ✓ | ✗ | ✗ | ✗ |
| View Analytics | ✓ | ✓ (Personal) | ✗ | ✗ |
| View Appointments | ✓ | ✓ | ✓ | ✓ |
| Access Patient History | ✓ | ✓ | ✓ | ✓ (Own) |
| Add Diagnosis | ✗ | ✓ | ✗ | ✗ |
| Write Prescriptions | ✗ | ✓ | ✗ | ✗ |
| Register Patients | ✗ | ✗ | ✓ | ✗ |
| Book Appointments | ✗ | ✗ | ✓ | ✓ (Own) |
| Update Profile | ✓ | ✓ | ✓ | ✓ |

---

## Testing with cURL

### Register as Patient
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "Patient"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Current User (Replace TOKEN with actual token)
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer TOKEN"
```

### Get Patient Profile (Patient role)
```bash
curl -X GET http://localhost:5000/api/patient/profile \
  -H "Authorization: Bearer PATIENT_TOKEN"
```

### Get All Doctors (Admin role)
```bash
curl -X GET http://localhost:5000/api/admin/doctors \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## Next Steps

The backend is now ready for:
1. Frontend integration
2. Database setup and migration
3. Additional validations and error handling
4. Rate limiting and security hardening
5. Payment gateway integration (for subscription plans)
6. Email notifications
7. PDF generation for prescriptions

Let me know what you'd like to add or modify!

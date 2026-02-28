const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const receptionistController = require('../controllers/receptionistController');

const router = express.Router();

// All receptionist routes require authentication and Receptionist role
router.use(auth, authorize('Receptionist'));

// Patient registration
router.post('/register-patient', receptionistController.registerPatient);

// Appointment booking
router.post('/book-appointment', receptionistController.bookAppointment);

// Patient management
router.put('/patient/:patientId', receptionistController.updatePatientInfo);

// Schedule management
router.get('/appointments', receptionistController.getAppointmentSchedule);
router.put('/appointment/:appointmentId/cancel', receptionistController.cancelAppointment);
router.put('/appointment/:appointmentId/reschedule', receptionistController.rescheduleAppointment);

// Dashboard
const dashboardController = require('../controllers/dashboardController');
router.get('/dashboard', dashboardController.receptionistDashboard);

module.exports = router;

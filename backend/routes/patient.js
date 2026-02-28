const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const patientController = require('../controllers/patientController');

const router = express.Router();

// All patient routes require authentication and Patient role
router.use(auth, authorize('Patient'));

// Profile
router.get('/profile', patientController.getPatientProfile);
router.put('/profile', patientController.updatePatientProfile);

// Appointments
router.get('/appointments', patientController.getAppointmentHistory);
router.get('/appointments/upcoming', patientController.getUpcomingAppointments);

// Medical history timeline
router.get('/history', patientController.getMedicalHistory);

// Prescriptions
router.get('/prescriptions', patientController.getPrescriptions);
router.get('/prescription/:prescriptionId/download', patientController.downloadPrescriptionPDF);

// Dashboard
const dashboardController = require('../controllers/dashboardController');
router.get('/dashboard', dashboardController.patientDashboard);

module.exports = router;

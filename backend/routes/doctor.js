const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const doctorController = require('../controllers/doctorController');

const router = express.Router();

// All doctor routes require authentication and Doctor role
router.use(auth, authorize('Doctor'));

// Appointments
router.get('/appointments', doctorController.getDoctorAppointments);

// Dashboard
const dashboardController = require('../controllers/dashboardController');
router.get('/dashboard', dashboardController.doctorDashboard);

// Patient history
router.get('/patient-history/:patientId', doctorController.getPatientHistory);

// Diagnosis
router.post('/diagnosis', doctorController.addDiagnosis);

// Prescription
router.post('/prescription', doctorController.writePrescription);

// Update appointment status
router.put('/appointment/:id/status', doctorController.updateAppointmentStatus);

// Analytics
router.get('/analytics', doctorController.getDoctorAnalytics);

module.exports = router;

const express = require('express');
const auth = require('../middleware/auth');
const authorize = require('../middleware/authorize');
const adminController = require('../controllers/adminController');

const router = express.Router();

// All admin routes require authentication and Admin role
router.use(auth, authorize('Admin'));

// Doctor management
router.get('/doctors', adminController.getAllDoctors);
router.post('/doctors', adminController.createDoctor);
router.put('/doctors/:id', adminController.updateDoctor);
router.delete('/doctors/:id', adminController.deleteDoctor);

// Receptionist management
router.get('/receptionists', adminController.getAllReceptionists);
router.post('/receptionists', adminController.createReceptionist);

// Subscription plans
router.get('/subscription-plans', adminController.getAllSubscriptionPlans);
router.post('/subscription-plans', adminController.createSubscriptionPlan);

// Analytics & monitoring
router.get('/analytics', adminController.getSystemAnalytics);
router.get('/system-usage', adminController.getSystemUsage);
// Dashboard
const dashboardController = require('../controllers/dashboardController');
router.get('/dashboard', dashboardController.adminDashboard);

module.exports = router;

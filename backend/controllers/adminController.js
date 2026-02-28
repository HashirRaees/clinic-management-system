const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Receptionist = require('../models/Receptionist');
const SubscriptionPlan = require('../models/SubscriptionPlan');
const Analytics = require('../models/Analytics');
const Appointment = require('../models/Appointment');

// @desc    Get all doctors
// @route   GET /api/admin/doctors
// @access  Private/Admin
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate('userId', ['name', 'email', 'isActive'])
      .select('-createdAt');

    res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching doctors',
      error: error.message,
    });
  }
};

// @desc    Create a new doctor
// @route   POST /api/admin/doctors
// @access  Private/Admin
exports.createDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, licenseNumber, experience, phone } = req.body;

    if (!name || !email || !password || !specialization || !licenseNumber || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: 'Doctor',
    });

    // Create doctor profile
    const doctor = await Doctor.create({
      userId: user._id,
      specialization,
      licenseNumber,
      experience,
      phone,
    });

    res.status(201).json({
      success: true,
      message: 'Doctor created successfully',
      data: doctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating doctor',
      error: error.message,
    });
  }
};

// @desc    Update doctor
// @route   PUT /api/admin/doctors/:id
// @access  Private/Admin
exports.updateDoctor = async (req, res) => {
  try {
    const { specialization, licenseNumber, experience, phone, isVerified } = req.body;

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { specialization, licenseNumber, experience, phone, isVerified },
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Doctor updated successfully',
      data: doctor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating doctor',
      error: error.message,
    });
  }
};

// @desc    Delete doctor
// @route   DELETE /api/admin/doctors/:id
// @access  Private/Admin
exports.deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
      });
    }

    await User.findByIdAndUpdate(doctor.userId, { isActive: false });
    await doctor.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Doctor deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting doctor',
      error: error.message,
    });
  }
};

// @desc    Get all receptionists
// @route   GET /api/admin/receptionists
// @access  Private/Admin
exports.getAllReceptionists = async (req, res) => {
  try {
    const receptionists = await Receptionist.find()
      .populate('userId', ['name', 'email', 'isActive'])
      .select('-createdAt');

    res.status(200).json({
      success: true,
      count: receptionists.length,
      data: receptionists,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching receptionists',
      error: error.message,
    });
  }
};

// @desc    Create receptionist
// @route   POST /api/admin/receptionists
// @access  Private/Admin
exports.createReceptionist = async (req, res) => {
  try {
    const { name, email, password, employeeId, phone, department, shift } = req.body;

    if (!name || !email || !password || !employeeId || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: 'Receptionist',
    });

    // Create receptionist profile
    const receptionist = await Receptionist.create({
      userId: user._id,
      employeeId,
      phone,
      department,
      shift,
    });

    res.status(201).json({
      success: true,
      message: 'Receptionist created successfully',
      data: receptionist,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating receptionist',
      error: error.message,
    });
  }
};

// @desc    Create subscription plan
// @route   POST /api/admin/subscription-plans
// @access  Private/Admin
exports.createSubscriptionPlan = async (req, res) => {
  try {
    const { name, description, price, validity, features, maxAppointments, maxDoctors } = req.body;

    if (!name || !price || !validity) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, price, and validity',
      });
    }

    const plan = await SubscriptionPlan.create({
      name,
      description,
      price,
      validity,
      features,
      maxAppointments,
      maxDoctors,
    });

    res.status(201).json({
      success: true,
      message: 'Subscription plan created successfully',
      data: plan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating subscription plan',
      error: error.message,
    });
  }
};

// @desc    Get all subscription plans
// @route   GET /api/admin/subscription-plans
// @access  Private/Admin
exports.getAllSubscriptionPlans = async (req, res) => {
  try {
    const plans = await SubscriptionPlan.find();

    res.status(200).json({
      success: true,
      count: plans.length,
      data: plans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching subscription plans',
      error: error.message,
    });
  }
};

// @desc    Get system analytics
// @route   GET /api/admin/analytics
// @access  Private/Admin
exports.getSystemAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalAppointments = await Appointment.countDocuments();
    const completedAppointments = await Appointment.countDocuments({ status: 'Completed' });
    const totalDoctors = await Doctor.countDocuments();
    const totalPatients = await User.countDocuments({ role: 'Patient' });

    const analytics = {
      success: true,
      data: {
        totalUsers,
        totalAppointments,
        completedAppointments,
        totalDoctors,
        totalPatients,
        appointmentCompletionRate: totalAppointments > 0 ? 
          ((completedAppointments / totalAppointments) * 100).toFixed(2) + '%' : '0%',
      },
    };

    res.status(200).json(analytics);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics',
      error: error.message,
    });
  }
};

// @desc    Monitor system usage
// @route   GET /api/admin/system-usage
// @access  Private/Admin
exports.getSystemUsage = async (req, res) => {
  try {
    const activeUsers = await User.countDocuments({ isActive: true });
    const inactiveUsers = await User.countDocuments({ isActive: false });
    const appointmentsToday = await Appointment.countDocuments({
      appointmentDate: {
        $gte: new Date().setHours(0, 0, 0, 0),
        $lt: new Date().setHours(23, 59, 59, 999),
      },
    });

    res.status(200).json({
      success: true,
      data: {
        activeUsers,
        inactiveUsers,
        appointmentsToday,
        totalAppointmentsPending: await Appointment.countDocuments({ status: 'Scheduled' }),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching system usage',
      error: error.message,
    });
  }
};

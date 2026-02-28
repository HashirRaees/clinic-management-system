const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Receptionist = require('../models/Receptionist');
const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const Diagnosis = require('../models/Diagnosis');

// Admin dashboard
exports.adminDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalDoctors = await Doctor.countDocuments();
    const totalReceptionists = await Receptionist.countDocuments();
    const totalPatients = await User.countDocuments({ role: 'Patient' });
    const totalAppointments = await Appointment.countDocuments();
    const appointmentsToday = await Appointment.countDocuments({
      appointmentDate: {
        $gte: new Date().setHours(0, 0, 0, 0),
        $lt: new Date().setHours(23, 59, 59, 999),
      },
    });

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalDoctors,
        totalReceptionists,
        totalPatients,
        totalAppointments,
        appointmentsToday,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Doctor dashboard
exports.doctorDashboard = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user._id });
    if (!doctor) return res.status(404).json({ success: false, message: 'Doctor profile not found' });

    const totalAppointments = await Appointment.countDocuments({ doctorId: doctor._id });
    const upcoming = await Appointment.find({ doctorId: doctor._id, appointmentDate: { $gte: new Date() } })
      .limit(10)
      .sort({ appointmentDate: 1 });
    const patientsServed = await Appointment.distinct('patientId', { doctorId: doctor._id });

    res.status(200).json({
      success: true,
      data: {
        doctor: { id: doctor._id, specialization: doctor.specialization, isVerified: doctor.isVerified },
        totalAppointments,
        upcomingAppointments: upcoming,
        patientsServed: patientsServed.length,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Receptionist dashboard
exports.receptionistDashboard = async (req, res) => {
  try {
    const receptionist = await Receptionist.findOne({ userId: req.user._id });
    if (!receptionist) return res.status(404).json({ success: false, message: 'Receptionist profile not found' });

    const todaysAppointments = await Appointment.countDocuments({
      appointmentDate: { $gte: new Date().setHours(0, 0, 0, 0), $lt: new Date().setHours(23, 59, 59, 999) },
    });

    res.status(200).json({
      success: true,
      data: {
        receptionist: { id: receptionist._id, employeeId: receptionist.employeeId },
        appointmentsBooked: receptionist.appointmentsBooked,
        todaysAppointments,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Patient dashboard
exports.patientDashboard = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });
    if (!patient) return res.status(404).json({ success: false, message: 'Patient profile not found' });

    const upcoming = await Appointment.find({ patientId: patient._id, appointmentDate: { $gte: new Date() }, status: 'Scheduled' })
      .limit(10)
      .sort({ appointmentDate: 1 })
      .populate('doctorId', ['specialization']);

    const prescriptions = await Prescription.find({ patientId: patient._id }).limit(10).sort({ issuedDate: -1 });
    const diagnoses = await Diagnosis.find({ patientId: patient._id }).limit(10).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        patient: { id: patient._id, phone: patient.phone },
        upcomingAppointments: upcoming,
        recentPrescriptions: prescriptions,
        recentDiagnoses: diagnoses,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

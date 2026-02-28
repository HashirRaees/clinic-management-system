const Appointment = require('../models/Appointment');
const Diagnosis = require('../models/Diagnosis');
const Prescription = require('../models/Prescription');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

// @desc    Get all appointments for a doctor
// @route   GET /api/doctor/appointments
// @access  Private/Doctor
exports.getDoctorAppointments = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user._id });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
      });
    }

    const appointments = await Appointment.find({ doctorId: doctor._id })
      .populate('patientId', ['name', 'email', 'phone'])
      .populate('receptionistId', ['name', 'email'])
      .sort({ appointmentDate: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching appointments',
      error: error.message,
    });
  }
};

// @desc    Get patient history for a doctor
// @route   GET /api/doctor/patient-history/:patientId
// @access  Private/Doctor
exports.getPatientHistory = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.patientId);

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }

    const appointments = await Appointment.find({ patientId: req.params.patientId });
    const diagnoses = await Diagnosis.find({ patientId: req.params.patientId });
    const prescriptions = await Prescription.find({ patientId: req.params.patientId });

    res.status(200).json({
      success: true,
      data: {
        patient,
        appointments: appointments.length,
        diagnoses: diagnoses.length,
        prescriptions: prescriptions.length,
        medicalHistory: {
          appointments,
          diagnoses,
          prescriptions,
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching patient history',
      error: error.message,
    });
  }
};

// @desc    Add diagnosis
// @route   POST /api/doctor/diagnosis
// @access  Private/Doctor
exports.addDiagnosis = async (req, res) => {
  try {
    const { appointmentId, patientId, diagnosis, symptoms, severity, treatmentPlan, followUpDate, notes } = req.body;

    if (!appointmentId || !patientId || !diagnosis) {
      return res.status(400).json({
        success: false,
        message: 'Please provide appointmentId, patientId, and diagnosis',
      });
    }

    const doctor = await Doctor.findOne({ userId: req.user._id });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
      });
    }

    const diagnosisRecord = await Diagnosis.create({
      appointmentId,
      patientId,
      doctorId: doctor._id,
      diagnosis,
      symptoms,
      severity,
      treatmentPlan,
      followUpDate,
      notes,
    });

    res.status(201).json({
      success: true,
      message: 'Diagnosis added successfully',
      data: diagnosisRecord,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error adding diagnosis',
      error: error.message,
    });
  }
};

// @desc    Write prescription
// @route   POST /api/doctor/prescription
// @access  Private/Doctor
exports.writePrescription = async (req, res) => {
  try {
    const { appointmentId, patientId, medicines, diagnosis, notes, expiryDate } = req.body;

    if (!patientId || !medicines || medicines.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide patientId and medicines array',
      });
    }

    const doctor = await Doctor.findOne({ userId: req.user._id });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
      });
    }

    const prescription = await Prescription.create({
      appointmentId,
      patientId,
      doctorId: doctor._id,
      medicines,
      diagnosis,
      notes,
      expiryDate,
    });

    res.status(201).json({
      success: true,
      message: 'Prescription created successfully',
      data: prescription,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating prescription',
      error: error.message,
    });
  }
};

// @desc    Get doctor analytics
// @route   GET /api/doctor/analytics
// @access  Private/Doctor
exports.getDoctorAnalytics = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.user._id });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor profile not found',
      });
    }

    const totalAppointments = await Appointment.countDocuments({ doctorId: doctor._id });
    const completedAppointments = await Appointment.countDocuments({
      doctorId: doctor._id,
      status: 'Completed',
    });
    const cancelledAppointments = await Appointment.countDocuments({
      doctorId: doctor._id,
      status: 'Cancelled',
    });
    const totalPatients = await Appointment.distinct('patientId', { doctorId: doctor._id });

    res.status(200).json({
      success: true,
      data: {
        totalAppointments,
        completedAppointments,
        cancelledAppointments,
        totalPatientsServed: totalPatients.length,
        completionRate: totalAppointments > 0 ? 
          ((completedAppointments / totalAppointments) * 100).toFixed(2) + '%' : '0%',
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics',
      error: error.message,
    });
  }
};

// @desc    Update appointment status (Complete, Cancelled, No-Show)
// @route   PUT /api/doctor/appointment/:id/status
// @access  Private/Doctor
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    if (!['Scheduled', 'Completed', 'Cancelled', 'No-Show'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status, notes },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    res.status(200).json({ success: true, message: 'Appointment status updated', data: appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating appointment status', error: error.message });
  }
};

const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
const PatientAudit = require('../models/PatientAudit');
const PDFDocument = require('pdfkit');
const Diagnosis = require('../models/Diagnosis');
const User = require('../models/User');

// @desc    Get patient profile
// @route   GET /api/patient/profile
// @access  Private/Patient
exports.getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient profile not found',
      });
    }

    res.status(200).json({
      success: true,
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching patient profile',
      error: error.message,
    });
  }
};

// @desc    Update patient profile
// @route   PUT /api/patient/profile
// @access  Private/Patient
exports.updatePatientProfile = async (req, res) => {
  try {
    const { phone, dateOfBirth, gender, address, city, state, zipCode, allergies, emergencyContact } = req.body;

    const patient = await Patient.findOneAndUpdate(
      { userId: req.user._id },
      { phone, dateOfBirth, gender, address, city, state, zipCode, allergies, emergencyContact },
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient profile not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: patient,
    });

    // Create Audit Log asynchronously (non-blocking)
    try {
      await PatientAudit.create({
        patientId: patient._id,
        userId: req.user._id,
        changes: req.body,
        note: 'Patient profile updated by patient'
      });
    } catch (auditError) {
      console.error('Failed to write patient audit:', auditError.message);
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating profile',
      error: error.message,
    });
  }
};

// @desc    Get appointment history
// @route   GET /api/patient/appointments
// @access  Private/Patient
exports.getAppointmentHistory = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient profile not found',
      });
    }

    const appointments = await Appointment.find({ patientId: patient._id })
      .populate('doctorId', ['name', 'specialization'])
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

// @desc    Get prescriptions
// @route   GET /api/patient/prescriptions
// @access  Private/Patient
exports.getPrescriptions = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient profile not found',
      });
    }

    const prescriptions = await Prescription.find({ patientId: patient._id })
      .populate('doctorId', ['name', 'specialization'])
      .sort({ issuedDate: -1 });

    res.status(200).json({
      success: true,
      count: prescriptions.length,
      data: prescriptions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching prescriptions',
      error: error.message,
    });
  }
};

// @desc    Download prescription PDF (simulation)
// @route   GET /api/patient/prescription/:prescriptionId/download
// @access  Private/Patient
exports.downloadPrescriptionPDF = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.prescriptionId).populate('doctorId patientId');

    if (!prescription) {
      return res.status(404).json({
        success: false,
        message: 'Prescription not found',
      });
    }

    // Check if patient owns this prescription
    const patient = await Patient.findOne({ userId: req.user._id });
    if (prescription.patientId._id.toString() !== patient._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized access to prescription',
      });
    }

    // Generate a real PDF and stream it
    const doc = new PDFDocument({ margin: 40 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=prescription_${prescription._id}.pdf`);

    doc.fontSize(18).text('Prescription', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Doctor: ${prescription.doctorId.name}`);
    doc.text(`Patient: ${prescription.patientId.name}`);
    doc.text(`Phone: ${prescription.patientId.phone || 'N/A'}`);
    doc.text(`Issued: ${prescription.issuedDate.toDateString()}`);
    if (prescription.expiryDate) doc.text(`Expiry: ${prescription.expiryDate.toDateString()}`);
    doc.moveDown();
    doc.fontSize(14).text('Diagnosis');
    doc.fontSize(12).text(prescription.diagnosis || 'N/A');
    doc.moveDown();
    doc.fontSize(14).text('Medicines');
    prescription.medicines.forEach((m, i) => {
      doc.moveDown(0.3);
      doc.fontSize(12).text(`${i + 1}. ${m.name} — ${m.dosage} — ${m.frequency} — ${m.duration}`);
      if (m.instructions) doc.fontSize(10).text(`Instructions: ${m.instructions}`);
    });
    doc.moveDown();
    doc.fontSize(12).text(`Notes: ${prescription.notes || 'N/A'}`);

    doc.pipe(res);
    doc.end();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error downloading prescription',
      error: error.message,
    });
  }
};

// @desc    Get upcoming appointments
// @route   GET /api/patient/appointments/upcoming
// @access  Private/Patient
exports.getUpcomingAppointments = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient profile not found',
      });
    }

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate());

    const appointments = await Appointment.find({
      patientId: patient._id,
      appointmentDate: { $gte: tomorrow },
      status: 'Scheduled',
    })
      .populate('doctorId', ['name', 'specialization'])
      .sort({ appointmentDate: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching upcoming appointments',
      error: error.message,
    });
  }
};

// @desc    Get full medical history timeline (appointments, diagnoses, prescriptions)
// @route   GET /api/patient/history
// @access  Private/Patient
exports.getMedicalHistory = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.user._id });

    if (!patient) {
      return res.status(404).json({ success: false, message: 'Patient profile not found' });
    }

    const [appointments, diagnoses, prescriptions] = await Promise.all([
      Appointment.find({ patientId: patient._id })
        .populate('doctorId', ['name', 'specialization'])
        .sort({ appointmentDate: -1 }),
      Diagnosis.find({ patientId: patient._id })
        .populate('doctorId', ['name', 'specialization'])
        .sort({ createdAt: -1 }),
      Prescription.find({ patientId: patient._id })
        .populate('doctorId', ['name', 'specialization'])
        .sort({ issuedDate: -1 }),
    ]);

    // Normalize into a timeline
    const timeline = [
      ...appointments.map(a => ({ type: 'Appointment', date: a.appointmentDate || a.createdAt, data: a })),
      ...diagnoses.map(d => ({ type: 'Diagnosis', date: d.createdAt, data: d })),
      ...prescriptions.map(p => ({ type: 'Prescription', date: p.issuedDate || p.createdAt, data: p }))
    ];

    // Sort by date descending
    timeline.sort((x, y) => new Date(y.date) - new Date(x.date));

    res.status(200).json({ success: true, count: timeline.length, data: timeline });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching medical history', error: error.message });
  }
};

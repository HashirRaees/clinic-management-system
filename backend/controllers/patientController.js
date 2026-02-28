const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Prescription = require('../models/Prescription');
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

    // Generate PDF content simulation
    const pdfContent = `
    ==================== PRESCRIPTION ====================
    
    Doctor: ${prescription.doctorId.name}
    Patient: ${prescription.patientId.name}
    Phone: ${prescription.patientId.phone}
    
    Issued Date: ${prescription.issuedDate.toDateString()}
    Expiry Date: ${prescription.expiryDate ? prescription.expiryDate.toDateString() : 'N/A'}
    
    Diagnosis: ${prescription.diagnosis || 'N/A'}
    
    --------MEDICINES--------
    ${prescription.medicines
      .map(
        (medicine) =>
          `Name: ${medicine.name}
    Dosage: ${medicine.dosage}
    Frequency: ${medicine.frequency}
    Duration: ${medicine.duration}
    Instructions: ${medicine.instructions}
    `
      )
      .join('\n')}
    
    Notes: ${prescription.notes || 'N/A'}
    
    =====================================================
    `;

    res.status(200).json({
      success: true,
      message: 'Prescription PDF generated',
      data: {
        prescription,
        pdfContent,
      },
    });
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

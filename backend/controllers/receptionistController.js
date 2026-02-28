const Patient = require('../models/Patient');
const Appointment = require('../models/Appointment');
const Receptionist = require('../models/Receptionist');
const User = require('../models/User');
const Doctor = require('../models/Doctor');

// @desc    Register new patient
// @route   POST /api/receptionist/register-patient
// @access  Private/Receptionist
exports.registerPatient = async (req, res) => {
  try {
    const { name, email, password, phone, dateOfBirth, gender, address, city, state, zipCode, allergies, emergencyContact } = req.body;

    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, password, and phone',
      });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: 'Patient',
    });

    // Create patient profile
    const patient = await Patient.create({
      userId: user._id,
      phone,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      zipCode,
      allergies,
      emergencyContact,
    });

    res.status(201).json({
      success: true,
      message: 'Patient registered successfully',
      data: patient,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error registering patient',
      error: error.message,
    });
  }
};

// @desc    Book appointment
// @route   POST /api/receptionist/book-appointment
// @access  Private/Receptionist
exports.bookAppointment = async (req, res) => {
  try {
    const { patientId, doctorId, appointmentDate, timeSlot, reason } = req.body;

    if (!patientId || !doctorId || !appointmentDate || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: 'Please provide patientId, doctorId, appointmentDate, and timeSlot',
      });
    }

    // Check if patient exists
    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }

    // Check if doctor exists
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found',
      });
    }

    // Check if time slot is already booked
    const existingAppointment = await Appointment.findOne({
      doctorId,
      appointmentDate,
      timeSlot,
      status: { $ne: 'Cancelled' },
    });

    if (existingAppointment) {
      return res.status(409).json({
        success: false,
        message: 'Time slot already booked',
      });
    }

    const receptionist = await Receptionist.findOne({ userId: req.user._id });

    const appointment = await Appointment.create({
      patientId,
      doctorId,
      receptionistId: receptionist._id,
      appointmentDate,
      timeSlot,
      reason,
    });

    // Update counts
    await Patient.findByIdAndUpdate(patientId, { $inc: { appointmentCount: 1 } });
    await Doctor.findByIdAndUpdate(doctorId, { $inc: { appointmentCount: 1 } });
    await Receptionist.findByIdAndUpdate(receptionist._id, { $inc: { appointmentsBooked: 1 } });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error booking appointment',
      error: error.message,
    });
  }
};

// @desc    Update patient info
// @route   PUT /api/receptionist/patient/:patientId
// @access  Private/Receptionist
exports.updatePatientInfo = async (req, res) => {
  try {
    const { phone, address, city, state, zipCode, allergies, emergencyContact } = req.body;

    const patient = await Patient.findByIdAndUpdate(
      req.params.patientId,
      { phone, address, city, state, zipCode, allergies, emergencyContact },
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Patient info updated successfully',
      data: patient,
    });

    // Create Audit Log asynchronously (non-blocking)
    try {
      const PatientAudit = require('../models/PatientAudit');
      await PatientAudit.create({
        patientId: patient._id,
        userId: req.user._id,
        changes: { phone, address, city, state, zipCode, allergies, emergencyContact },
        note: 'Patient info updated by receptionist'
      });
    } catch (auditError) {
      console.error('Patient audit log failed to create:', auditError.message);
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating patient info',
      error: error.message,
    });
  }
};

// @desc    Get all appointments (daily schedule)
// @route   GET /api/receptionist/appointments
// @access  Private/Receptionist
exports.getAppointmentSchedule = async (req, res) => {
  try {
    const { date } = req.query;
    const filter = {};

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);

      filter.appointmentDate = {
        $gte: startDate,
        $lt: endDate,
      };
    }

    const appointments = await Appointment.find(filter)
      .populate('patientId', ['name', 'email', 'phone'])
      .populate('doctorId', ['name', 'specialization'])
      .sort({ appointmentDate: 1, timeSlot: 1 });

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

// @desc    Cancel appointment
// @route   PUT /api/receptionist/appointment/:appointmentId/cancel
// @access  Private/Receptionist
exports.cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.appointmentId,
      { status: 'Cancelled' },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Appointment cancelled successfully',
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error cancelling appointment',
      error: error.message,
    });
  }
};

// @desc    Reschedule appointment
// @route   PUT /api/receptionist/appointment/:appointmentId/reschedule
// @access  Private/Receptionist
exports.rescheduleAppointment = async (req, res) => {
  try {
    const { appointmentDate, timeSlot } = req.body;

    if (!appointmentDate || !timeSlot) {
      return res.status(400).json({ success: false, message: 'Please provide appointmentDate and timeSlot' });
    }

    const appointment = await Appointment.findById(req.params.appointmentId);
    if (!appointment) return res.status(404).json({ success: false, message: 'Appointment not found' });

    // Check if time slot is available
    const existing = await Appointment.findOne({
      doctorId: appointment.doctorId,
      appointmentDate,
      timeSlot,
      status: { $ne: 'Cancelled' },
      _id: { $ne: appointment._id },
    });

    if (existing) {
      return res.status(409).json({ success: false, message: 'Time slot already booked' });
    }

    appointment.appointmentDate = appointmentDate;
    appointment.timeSlot = timeSlot;
    await appointment.save();

    res.status(200).json({ success: true, message: 'Appointment rescheduled', data: appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error rescheduling appointment', error: error.message });
  }
};

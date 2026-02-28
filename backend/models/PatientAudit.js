const mongoose = require('mongoose');

const patientAuditSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    changes: { type: Object },
    note: { type: String },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PatientAudit', patientAuditSchema);

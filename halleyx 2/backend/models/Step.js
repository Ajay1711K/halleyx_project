const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
  workflowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
  name: { type: String, required: true },
  type: {
    type: String,
    enum: ['Task', 'Approval', 'Notification'],
    required: true
  },
  config: { type: mongoose.Schema.Types.Mixed, default: {} },
  order: { type: Number, required: true }
}, { timestamps: true });

// Optional: Virtual or method to get all rules for this step
module.exports = mongoose.model('Step', stepSchema);

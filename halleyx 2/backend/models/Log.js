const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
  executionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Execution', required: true },
  stepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step' },
  action: { type: String, required: true }, // e.g., "Evaluated Rules", "Task Executed", "Workflow Started"
  result: { type: mongoose.Schema.Types.Mixed }, // Details of the action
}, { timestamps: true });

module.exports = mongoose.model('Log', logSchema);

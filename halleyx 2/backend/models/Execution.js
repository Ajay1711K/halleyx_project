const mongoose = require('mongoose');

const executionSchema = new mongoose.Schema({
  workflowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
  inputData: { type: mongoose.Schema.Types.Mixed, default: {} },
  currentStepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step', default: null },
  status: {
    type: String,
    enum: ['Pending', 'Running', 'Completed', 'Failed'],
    default: 'Pending'
  },
  resultData: { type: mongoose.Schema.Types.Mixed, default: {} },
}, { timestamps: true });

module.exports = mongoose.model('Execution', executionSchema);

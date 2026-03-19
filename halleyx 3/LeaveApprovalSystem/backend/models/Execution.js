const mongoose = require('mongoose');

const executionSchema = new mongoose.Schema({
    workflowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Submitter
    payload: { type: mongoose.Schema.Types.Mixed }, // The leave request details
    status: { type: String, enum: ['Pending', 'In Progress', 'Approved', 'Rejected'], default: 'Pending' },
    currentStepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step' },
    pendingActionBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] // Users who need to approve
}, { timestamps: true });

module.exports = mongoose.model('Execution', executionSchema);

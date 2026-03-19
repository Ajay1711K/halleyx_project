const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema({
    workflowId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workflow', required: true },
    uiId: { type: String }, // For Canvas UI tracking
    type: { type: String, enum: ['Task', 'Approval', 'Notification', 'Start', 'End'], required: true },
    name: { type: String, required: true },
    config: { type: mongoose.Schema.Types.Mixed }, // Dynamic config (e.g., target user role for approval, payload for task)
    nextStepIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Step' }]
}, { timestamps: true });

module.exports = mongoose.model('Step', stepSchema);

const mongoose = require('mongoose');

const logSchema = new mongoose.Schema({
    executionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Execution', required: true },
    stepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step' },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // User taking action
    action: { type: String, required: true }, // e.g., 'Submitted', 'Evaluated Rule', 'Approved', 'Rejected'
    details: { type: String }, // e.g. outcome of rule
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Log', logSchema);

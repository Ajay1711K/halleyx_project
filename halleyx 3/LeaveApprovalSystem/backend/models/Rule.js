const mongoose = require('mongoose');

const ruleSchema = new mongoose.Schema({
    stepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step', required: true },
    condition: { type: String, required: true }, // e.g. "leaveDays > 5" or "true" for default
    targetStepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step', required: true },
    priority: { type: Number, default: 0 } // Higher processes first
}, { timestamps: true });

module.exports = mongoose.model('Rule', ruleSchema);

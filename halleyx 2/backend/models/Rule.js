const mongoose = require('mongoose');

const ruleSchema = new mongoose.Schema({
  stepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step', required: true },
  condition: { type: String, required: true }, // e.g., "amount > 100 && priority == 'High'"
  nextStepId: { type: mongoose.Schema.Types.ObjectId, ref: 'Step' }, // null if it's the end of workflow
  priority: { type: Number, default: 0 } // Higher number = evaluated earlier
}, { timestamps: true });

module.exports = mongoose.model('Rule', ruleSchema);

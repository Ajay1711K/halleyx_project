const mongoose = require('mongoose');

const workflowSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    version: { type: Number, default: 1 },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Workflow', workflowSchema);

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['Employee', 'Manager'], default: 'Employee' },
  managerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // The person who approves their leaves
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

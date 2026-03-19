const User = require('../models/User');

exports.seedUsers = async (req, res) => {
  try {
    await User.deleteMany();
    const manager = await User.create({ name: 'Alice Manager', email: 'alice@company.com', role: 'Manager' });
    const employee = await User.create({ name: 'Bob Employee', email: 'bob@company.com', role: 'Employee', managerId: manager._id });
    res.json({ message: 'Users seeded', users: { manager, employee } });
  } catch(e) { res.status(500).json({error: e.message}); }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().populate('managerId', 'name email');
    res.json(users);
  } catch(e) { res.status(500).json({error: e.message}); }
};

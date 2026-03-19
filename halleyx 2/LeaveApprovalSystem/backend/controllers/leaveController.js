const LeaveRequest = require('../models/LeaveRequest');

exports.submitLeave = async (req, res) => {
  try {
    const { employeeId, managerId, startDate, endDate, reason } = req.body;
    const leave = await LeaveRequest.create({ employeeId, managerId, startDate, endDate, reason });
    res.status(201).json(leave);
  } catch(e) { res.status(500).json({error: e.message}); }
};

exports.getEmployeeLeaves = async (req, res) => {
  try {
    const leaves = await LeaveRequest.find({ employeeId: req.params.employeeId }).sort({createdAt: -1});
    res.json(leaves);
  } catch(e) { res.status(500).json({error: e.message}); }
};

exports.getManagerPendingLeaves = async (req, res) => {
  try {
    const leaves = await LeaveRequest.find({ managerId: req.params.managerId, status: 'Pending' })
                                     .populate('employeeId', 'name email')
                                     .sort({createdAt: -1});
    res.json(leaves);
  } catch(e) { res.status(500).json({error: e.message}); }
};

exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status, managerComment } = req.body;
    const leave = await LeaveRequest.findByIdAndUpdate(
      req.params.id, 
      { status, managerComment }, 
      { new: true }
    );
    res.json(leave);
  } catch(e) { res.status(500).json({error: e.message}); }
};

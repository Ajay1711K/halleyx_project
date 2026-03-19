const Log = require('../models/Log');

// Get logs by execution
exports.getLogsByExecution = async (req, res) => {
  try {
    const logs = await Log.find({ executionId: req.params.executionId }).populate('stepId').sort({ createdAt: 1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

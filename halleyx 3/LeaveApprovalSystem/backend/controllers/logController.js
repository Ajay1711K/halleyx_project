const Log = require('../models/Log');

exports.getLogs = async (req, res, next) => {
    try {
        const execId = req.query.executionId;
        const query = execId ? { executionId: execId } : {};
        const logs = await Log.find(query).populate('stepId').populate('userId').sort({ timestamp: -1 });
        res.status(200).json({ success: true, count: logs.length, data: logs });
    } catch (error) {
        next(error);
    }
};

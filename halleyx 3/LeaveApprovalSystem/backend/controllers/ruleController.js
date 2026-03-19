const Rule = require('../models/Rule');

exports.createRule = async (req, res, next) => {
    try {
        const rule = await Rule.create(req.body);
        res.status(201).json({ success: true, data: rule });
    } catch (error) {
        next(error);
    }
};

exports.getRules = async (req, res, next) => {
    try {
        const rules = await Rule.find({ stepId: req.params.stepId });
        res.status(200).json({ success: true, count: rules.length, data: rules });
    } catch (error) {
        next(error);
    }
};

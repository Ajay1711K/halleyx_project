const Step = require('../models/Step');
const Workflow = require('../models/Workflow');

exports.createStep = async (req, res, next) => {
    try {
        const step = await Step.create(req.body);
        res.status(201).json({ success: true, data: step });
    } catch (error) {
        next(error);
    }
};

exports.getSteps = async (req, res, next) => {
    try {
        const steps = await Step.find({ workflowId: req.params.workflowId });
        res.status(200).json({ success: true, count: steps.length, data: steps });
    } catch (error) {
        next(error);
    }
};

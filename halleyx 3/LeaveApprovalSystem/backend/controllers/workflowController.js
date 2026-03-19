const Workflow = require('../models/Workflow');

exports.getWorkflows = async (req, res, next) => {
    try {
        const workflows = await Workflow.find();
        res.status(200).json({ success: true, count: workflows.length, data: workflows });
    } catch (error) {
        next(error);
    }
};

exports.getWorkflow = async (req, res, next) => {
    try {
        const flow = await Workflow.findById(req.params.id);
        if(!flow) return res.status(404).json({ error: 'Not Found' });
        res.status(200).json({ success: true, data: flow });
    } catch (error) {
        next(error);
    }
};

exports.createWorkflow = async (req, res, next) => {
    try {
        const { name, description } = req.body;
        // Assume versioning happens separately or manually controlled
        const flow = await Workflow.create({ name, description });
        res.status(201).json({ success: true, data: flow });
    } catch (error) {
        next(error);
    }
};

exports.updateWorkflow = async (req, res, next) => {
    try {
        const flow = await Workflow.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        res.status(200).json({ success: true, data: flow });
    } catch(error) {
        next(error);
    }
};

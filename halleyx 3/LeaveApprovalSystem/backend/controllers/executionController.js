const Execution = require('../models/Execution');
const Step = require('../models/Step');
const executionEngine = require('../services/executionEngine');

exports.startExecution = async (req, res, next) => {
    try {
        const { workflowId, payload } = req.body;
        
        // Find start step
        const startStep = await Step.findOne({ workflowId, type: 'Start' });
        if(!startStep) return res.status(400).json({ error: 'Workflow has no Start step.' });

        // Create Execution
        const execution = await Execution.create({
            workflowId,
            userId: req.user._id,
            payload,
            status: 'Pending',
            currentStepId: startStep._id
        });

        // Trigger Engine
        await executionEngine.processExecution(execution._id, 'User Submitted Leave Request');
        
        res.status(201).json({ success: true, data: execution });
    } catch (error) {
        next(error);
    }
};

exports.approveExecution = async (req, res, next) => {
    try {
        const execution = await Execution.findById(req.params.id);
        if(!execution) return res.status(404).json({ error: 'Execution Not Found' });

        const step = await Step.findById(execution.currentStepId);
        if(step.type !== 'Approval') return res.status(400).json({ error: 'Current step is not an Approval step' });

        // Approve it and move engine
        await executionEngine.logAction(execution._id, step._id, req.user._id, 'Approved', req.body.comments || 'Manager Approved');
        
        // Find next step mapped to this approval based on Rules
        const nextStep = await executionEngine.evaluateNextStep(step._id, { ...execution.payload, _approved: true });
        
        if (nextStep) {
            execution.currentStepId = nextStep;
            execution.status = 'In Progress';
            await execution.save();
            await executionEngine.processExecution(execution._id, 'Manager Action Propagated');
        } else {
            // Default to End
            execution.status = 'Approved';
            execution.currentStepId = null;
            await execution.save();
        }

        res.status(200).json({ success: true, message: 'Approved successfully', data: execution });
    } catch (error) {
        next(error);
    }
};

exports.getExecutions = async (req, res, next) => {
    try {
        // If user is Admin/Manager, see all. If User, see own
        const filter = (req.user.role === 'User') ? { userId: req.user._id } : {};
        const execs = await Execution.find(filter).populate('workflowId').populate('currentStepId');
        res.status(200).json({ success: true, count: execs.length, data: execs });
    } catch (error) {
        next(error);
    }
};

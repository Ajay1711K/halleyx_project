const executionService = require('../services/executionService');
const Execution = require('../models/Execution');

exports.startExecution = async (req, res) => {
  try {
    const { workflowId, inputData } = req.body;
    const execution = await executionService.startWorkflowExecution(workflowId, inputData);
    res.status(201).json(execution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getExecution = async (req, res) => {
  try {
    const execution = await Execution.findById(req.params.id);
    if (!execution) return res.status(404).json({ message: 'Execution not found' });
    res.json(execution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllExecutions = async (req, res) => {
  try {
    const executions = await Execution.find().sort({ createdAt: -1 });
    res.json(executions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.resumeAfterApproval = async (req, res) => {
  try {
    const { id } = req.params;
    const { approved, nextStepId } = req.body; // In real logic we'd fetch rules again or force next step
    
    const execution = await Execution.findById(id);
    if (!execution || execution.status !== 'Pending') {
      return res.status(400).json({ message: 'Execution is not waiting for approval' });
    }
    
    execution.status = 'Running';
    await execution.save();
    
    // Simulate finding the next step based on approval (basic version)
    // Here we just jump to nextStepId provided by user or use the rules engine again
    if (nextStepId) {
      setImmediate(() => {
        executionService.executeStep(execution._id, nextStepId);
      });
    } else {
        execution.status = 'Completed';
        await execution.save();
    }
    
    res.json({ message: 'Execution resumed', execution });
  } catch (error) {
     res.status(500).json({ error: error.message });
  }
}

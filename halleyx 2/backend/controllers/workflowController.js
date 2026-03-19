const Workflow = require('../models/Workflow');

// Get all workflows
exports.getAllWorkflows = async (req, res) => {
  try {
    const workflows = await Workflow.find().sort({ createdAt: -1 });
    res.json(workflows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single workflow
exports.getWorkflowById = async (req, res) => {
  try {
    const workflow = await Workflow.findById(req.params.id);
    if (!workflow) return res.status(404).json({ message: 'Workflow not found' });
    res.json(workflow);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create workflow
exports.createWorkflow = async (req, res) => {
  try {
    const { name, description } = req.body;
    const newWorkflow = new Workflow({ name, description });
    const savedWorkflow = await newWorkflow.save();
    res.status(201).json(savedWorkflow);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update workflow
exports.updateWorkflow = async (req, res) => {
  try {
    const { name, description } = req.body;
    const updatedWorkflow = await Workflow.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true }
    );
    res.json(updatedWorkflow);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete workflow
exports.deleteWorkflow = async (req, res) => {
  try {
    await Workflow.findByIdAndDelete(req.params.id);
    res.json({ message: 'Workflow deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

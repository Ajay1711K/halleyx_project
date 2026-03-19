const Step = require('../models/Step');

// Get steps for a workflow
exports.getStepsByWorkflow = async (req, res) => {
  try {
    const steps = await Step.find({ workflowId: req.params.workflowId }).sort({ order: 1 });
    res.json(steps);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create step
exports.createStep = async (req, res) => {
  try {
    const { workflowId, name, type, config, order } = req.body;
    const newStep = new Step({ workflowId, name, type, config, order });
    const savedStep = await newStep.save();
    res.status(201).json(savedStep);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update step
exports.updateStep = async (req, res) => {
  try {
    const { name, type, config, order } = req.body;
    const updatedStep = await Step.findByIdAndUpdate(
      req.params.id,
      { name, type, config, order },
      { new: true }
    );
    res.json(updatedStep);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete step
exports.deleteStep = async (req, res) => {
  try {
    await Step.findByIdAndDelete(req.params.id);
    res.json({ message: 'Step deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

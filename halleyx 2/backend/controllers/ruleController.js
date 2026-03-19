const Rule = require('../models/Rule');

// Get rules for a step
exports.getRulesByStep = async (req, res) => {
  try {
    const rules = await Rule.find({ stepId: req.params.stepId }).sort({ priority: -1 });
    res.json(rules);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create rule
exports.createRule = async (req, res) => {
  try {
    const { stepId, condition, nextStepId, priority } = req.body;
    const newRule = new Rule({ stepId, condition, nextStepId, priority });
    const savedRule = await newRule.save();
    res.status(201).json(savedRule);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update rule
exports.updateRule = async (req, res) => {
  try {
    const { condition, nextStepId, priority } = req.body;
    const updatedRule = await Rule.findByIdAndUpdate(
      req.params.id,
      { condition, nextStepId, priority },
      { new: true }
    );
    res.json(updatedRule);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete rule
exports.deleteRule = async (req, res) => {
  try {
    await Rule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Rule deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

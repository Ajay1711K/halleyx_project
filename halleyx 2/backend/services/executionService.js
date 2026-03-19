const Step = require('../models/Step');
const Rule = require('../models/Rule');
const Execution = require('../models/Execution');
const Log = require('../models/Log');
const ruleEngine = require('../utils/ruleEngine');

exports.startWorkflowExecution = async (workflowId, inputData) => {
  const execution = new Execution({
    workflowId,
    inputData,
    status: 'Running'
  });
  await execution.save();

  await Log.create({
    executionId: execution._id,
    action: 'Workflow Started',
    result: { message: 'Workflow initialization started' }
  });

  const firstStep = await Step.findOne({ workflowId }).sort({ order: 1 });
  if (!firstStep) {
    execution.status = 'Completed';
    execution.resultData = { message: 'No steps found' };
    await execution.save();
    return execution;
  }

  // Run async
  setImmediate(() => {
    this.executeStep(execution._id, firstStep._id);
  });

  return execution;
};

exports.executeStep = async (executionId, stepId) => {
  try {
    const execution = await Execution.findById(executionId);
    if (!execution || execution.status === 'Failed') return;

    const step = await Step.findById(stepId);
    if (!step) throw new Error('Step not found');

    execution.currentStepId = step._id;
    await execution.save();

    await Log.create({
      executionId,
      stepId,
      action: 'Step Executed',
      result: { type: step.type, name: step.name }
    });

    if (step.type === 'Approval') {
      execution.status = 'Pending';
      await execution.save();
      await Log.create({ executionId, stepId, action: 'Workflow Paused', result: { reason: 'Waiting for Approval' }});
      return; // Stop execution until approved
    }

    // Process Rules
    const rules = await Rule.find({ stepId }).sort({ priority: -1 });
    let nextStepId = null;

    for (let rule of rules) {
      if (rule.condition === 'true' || rule.condition === 'fallback') {
        nextStepId = rule.nextStepId;
        break;
      }
      
      const isMatch = ruleEngine.evaluateCondition(rule.condition, execution.inputData);
      if (isMatch) {
        nextStepId = rule.nextStepId;
        await Log.create({
          executionId, stepId, action: 'Rule Matched', result: { condition: rule.condition }
        });
        break; // Go with highest priority matching rule
      }
    }

    if (nextStepId) {
      await this.executeStep(executionId, nextStepId);
    } else {
      execution.status = 'Completed';
      await execution.save();
      await Log.create({
        executionId, action: 'Workflow Completed', result: { message: 'Reached end of flow' }
      });
    }

  } catch (error) {
    console.error('Execution Error:', error);
    await Execution.findByIdAndUpdate(executionId, { status: 'Failed', resultData: { error: error.message } });
    await Log.create({ executionId, stepId, action: 'Step Failed', result: { error: error.message } });
  }
};

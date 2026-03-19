const Execution = require('../models/Execution');
const Step = require('../models/Step');
const Rule = require('../models/Rule');
const Log = require('../models/Log');
const ruleEngine = require('./ruleEngine');
const notificationService = require('./notificationService');

/**
 * Execution Engine evaluates where a request should go next
 */
class ExecutionEngine {
    
    async processExecution(executionId, actionDetails = '') {
        try {
            const execution = await Execution.findById(executionId).populate('workflowId');
            if (!execution) throw new Error('Execution not found');

            let currentStepId = execution.currentStepId;
            let step = await Step.findById(currentStepId);
            
            if (!step) {
                // Not started, find Start step
                step = await Step.findOne({ workflowId: execution.workflowId._id, type: 'Start' });
                if (!step) throw new Error('Start step not found for workflow');
                execution.currentStepId = step._id;
                await execution.save();
                currentStepId = step._id;
                await this.logAction(execution._id, step._id, null, 'Started Execution', actionDetails);
            }

            // Loop to process automated steps until we hit a block (Approval) or End
            let running = true;
            let preventInfiniteLoops = 0;
            const MAX_ITER = 50;

            while (running && preventInfiniteLoops < MAX_ITER) {
                preventInfiniteLoops++;
                
                // Fetch current step
                step = await Step.findById(currentStepId);
                
                if (step.type === 'Approval') {
                    // Check if approval is already done or pending
                    if (execution.status === 'Pending' || execution.status === 'In Progress') {
                        // The engine stops here, waiting for human input
                        execution.status = 'In Progress';
                        
                        // Set pending action
                        // config should contain target role or user
                        if (step.config && step.config.role) {
                            // Leave it empty or fetch users. For now, empty array, or we can just rely on Step config
                        }
                        await execution.save();
                        running = false;
                        break;
                    }
                }
                
                if (step.type === 'Task') {
                    // Execute automated task (e.g. deduct leave)
                    await this.logAction(execution._id, step._id, null, 'Executed Task', `Simulated Task: ${step.name}`);
                }
                
                if (step.type === 'Notification') {
                    // Execute Notification
                    await notificationService.sendNotification(execution.userId, step.config?.message || `Notification from ${step.name}`);
                    await this.logAction(execution._id, step._id, null, 'Sent Notification', step.config?.message);
                }
                
                if (step.type === 'End') {
                    // Workflow finished
                    execution.status = 'Approved'; // Default success status
                    execution.currentStepId = null;
                    await execution.save();
                    await this.logAction(execution._id, step._id, null, 'Workflow Completed', 'Reached End Step');
                    running = false;
                    break;
                }

                // If not stopped, determine Next Step based on RULES
                const nextStep = await this.evaluateNextStep(step._id, execution.payload);
                if (nextStep) {
                    currentStepId = nextStep._id;
                    execution.currentStepId = currentStepId;
                    await execution.save();
                } else {
                    // No valid next step, workflow stalled or finished
                    execution.status = 'Rejected';
                    await execution.save();
                    await this.logAction(execution._id, step._id, null, 'Workflow Stalled', 'No valid routing rules to next step');
                    running = false;
                    break;
                }
            }

            return execution;
        } catch (error) {
            console.error('Execution Error:', error);
            throw error;
        }
    }

    async evaluateNextStep(currentStepId, payload) {
        // Fetch all rules from this step, highest priority first
        const rules = await Rule.find({ stepId: currentStepId }).sort({ priority: -1 }).populate('targetStepId');
        
        for (const rule of rules) {
            if (ruleEngine.evaluate(rule.condition, payload)) {
                return rule.targetStepId;
            }
        }
        
        // If no explicit rules match, check if there's a simple direct link
        const step = await Step.findById(currentStepId).populate('nextStepIds');
        if (step.nextStepIds && step.nextStepIds.length > 0) {
            // Default to first next step if no rules exist
            if (rules.length === 0) return step.nextStepIds[0];
        }

        return null;
    }

    async logAction(executionId, stepId, userId, action, details) {
        await Log.create({
            executionId,
            stepId,
            userId,
            action,
            details
        });
    }
}

module.exports = new ExecutionEngine();

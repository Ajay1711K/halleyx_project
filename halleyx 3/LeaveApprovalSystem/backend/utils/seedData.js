const mongoose = require('mongoose');
const User = require('../models/User');
const Workflow = require('../models/Workflow');
const Step = require('../models/Step');
const Rule = require('../models/Rule');

async function seedData() {
    console.log('Seeding initial demo data...');
    try {
        // Create initial Users
        const admin = await User.create({ name: 'HR Admin', email: 'admin@company.com', password: 'password', role: 'Admin' });
        const manager = await User.create({ name: 'Tech Lead', email: 'manager@company.com', password: 'password', role: 'Manager' });
        const user = await User.create({ name: 'John Employee', email: 'user@company.com', password: 'password', role: 'User', managerId: manager._id });

        // Create Default Leave Workflow
        const flow = await Workflow.create({ name: 'Standard Leave Request', description: 'Handles sick and vacation leaves' });

        // Create Steps
        const startStep = await Step.create({ workflowId: flow._id, uiId: 'step_start', type: 'Start', name: 'Submit Leave Request' });
        const managerApproval = await Step.create({ workflowId: flow._id, uiId: 'step_mgr', type: 'Approval', name: 'Manager Review', config: { targetRole: 'Manager' } });
        const hrApproval = await Step.create({ workflowId: flow._id, uiId: 'step_hr', type: 'Approval', name: 'HR Final Review', config: { targetRole: 'Admin' } });
        const notifyTask = await Step.create({ workflowId: flow._id, uiId: 'step_notify', type: 'Notification', name: 'Notify Employee', config: { message: 'Leave Processed' } });
        const endStep = await Step.create({ workflowId: flow._id, uiId: 'step_end', type: 'End', name: 'Finish' });

        // Link steps: Start -> Manager Review -> notify -> end
        // Rule: If > 5 days -> goto HR instead of notify directly
        
        // Start always goes to manager
        startStep.nextStepIds = [managerApproval._id];
        await startStep.save();

        // Rules for manager approval output
        await Rule.create({ stepId: managerApproval._id, condition: 'leaveDays > 5', targetStepId: hrApproval._id, priority: 10 });
        await Rule.create({ stepId: managerApproval._id, condition: 'true', targetStepId: notifyTask._id, priority: 1 }); // Default fallback
        managerApproval.nextStepIds = [notifyTask._id]; // Default physical link
        await managerApproval.save();

        hrApproval.nextStepIds = [notifyTask._id];
        await hrApproval.save();

        notifyTask.nextStepIds = [endStep._id];
        await notifyTask.save();

        console.log('Data seeding completed successfully.');
        console.log(`Demo Credentials:`);
        console.log(`👤 Admin: admin@company.com / password`);
        console.log(`👤 Manager: manager@company.com / password`);
        console.log(`👤 User: user@company.com / password`);
    } catch (error) {
        console.error('Data seeding failed:', error);
        throw error;
    }
}

module.exports = seedData;

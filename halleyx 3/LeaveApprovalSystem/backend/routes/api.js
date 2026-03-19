const express = require('express');
const { protect, authorize } = require('../middleware/auth');

// Controllers
const authCtrl = require('../controllers/authController');
const flowCtrl = require('../controllers/workflowController');
const stepCtrl = require('../controllers/stepController');
const ruleCtrl = require('../controllers/ruleController');
const execCtrl = require('../controllers/executionController');
const logCtrl = require('../controllers/logController');

const router = express.Router();

// Auth Routes
router.post('/auth/login', authCtrl.login);
router.post('/auth/register', authCtrl.register);
router.get('/auth/me', protect, authCtrl.getMe);

// Workflow Routes
router.get('/workflows', protect, flowCtrl.getWorkflows);
router.get('/workflows/:id', protect, flowCtrl.getWorkflow);
router.post('/workflows', protect, authorize('Admin'), flowCtrl.createWorkflow);
router.put('/workflows/:id', protect, authorize('Admin'), flowCtrl.updateWorkflow);

// Step Routes
router.get('/workflows/:workflowId/steps', protect, stepCtrl.getSteps);
router.post('/steps', protect, authorize('Admin'), stepCtrl.createStep);

// Rule Routes
router.get('/steps/:stepId/rules', protect, authorize('Admin'), ruleCtrl.getRules);
router.post('/rules', protect, authorize('Admin'), ruleCtrl.createRule);

// Execution Routes
router.get('/executions', protect, execCtrl.getExecutions);
router.post('/executions', protect, execCtrl.startExecution);
router.post('/executions/:id/approve', protect, authorize('Admin', 'Manager'), execCtrl.approveExecution);

// Log Routes
router.get('/logs', protect, logCtrl.getLogs);

module.exports = router;

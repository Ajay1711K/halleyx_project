const express = require('express');
const router = express.Router();
const executionController = require('../controllers/executionController');

router.post('/start', executionController.startExecution);
router.get('/', executionController.getAllExecutions);
router.get('/:id', executionController.getExecution);
router.post('/:id/resume', executionController.resumeAfterApproval);

module.exports = router;

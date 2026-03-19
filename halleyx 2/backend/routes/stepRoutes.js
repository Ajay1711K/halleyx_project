const express = require('express');
const router = express.Router();
const stepController = require('../controllers/stepController');

router.get('/workflow/:workflowId', stepController.getStepsByWorkflow);
router.post('/', stepController.createStep);
router.put('/:id', stepController.updateStep);
router.delete('/:id', stepController.deleteStep);

module.exports = router;

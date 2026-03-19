const express = require('express');
const router = express.Router();
const logController = require('../controllers/logController');

router.get('/execution/:executionId', logController.getLogsByExecution);

module.exports = router;

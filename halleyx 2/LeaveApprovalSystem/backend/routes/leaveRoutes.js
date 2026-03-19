const express = require('express');
const router = express.Router();
const leaveController = require('../controllers/leaveController');

router.post('/', leaveController.submitLeave);
router.get('/employee/:employeeId', leaveController.getEmployeeLeaves);
router.get('/manager/:managerId/pending', leaveController.getManagerPendingLeaves);
router.put('/:id/status', leaveController.updateLeaveStatus);

module.exports = router;

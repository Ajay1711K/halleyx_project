const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/seed', userController.seedUsers);
router.get('/', userController.getUsers);

module.exports = router;

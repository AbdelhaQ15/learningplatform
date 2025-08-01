const express = require('express');
const router = express.Router();

//Controller
const userController = require('../Controllers/userController');


router.post('/register', userController.registerUser);
router.post('/login', userController.loginUser);
router.post(`/forgotpassword`, userController.forgotPassword);
router.post(`/:token`, userController.resetPassword);




module.exports = router;
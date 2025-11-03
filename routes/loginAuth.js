const express = require('express');
const router = express.Router();
const {
  registerPostController,
  loginSendOtpPostController,
  loginVerifyPostController
} = require('../controllers/authController');

router.post('/register', registerPostController);
router.post('/send-otp', loginSendOtpPostController);
router.post('/verify-otp', loginVerifyPostController);

module.exports = router;

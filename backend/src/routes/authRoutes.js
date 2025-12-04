const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRegister, validateLogin, validate } = require('../middleware/validationMiddleware');
const { authenticate } = require('../middleware/authMiddleware');

// POST /api/auth/register
router.post('/register', validateRegister, validate, authController.register);

// POST /api/auth/login
router.post('/login', validateLogin, validate, authController.login);

// POST /api/auth/logout
router.post('/logout', authenticate, authController.logout);

// GET /api/auth/me
router.get('/me', authenticate, authController.getCurrentUser);

module.exports = router;
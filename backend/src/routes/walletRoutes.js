const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { authenticate } = require('../middleware/authMiddleware');
const { validateDeposit, validate } = require('../middleware/validationMiddleware');

// GET /api/wallet
router.get('/', authenticate, walletController.getWallet);

// POST /api/wallet/deposit
router.post('/deposit', authenticate, validateDeposit, validate, walletController.deposit);

// GET /api/wallet/balance/:currency
router.get('/balance/:currency', authenticate, walletController.getBalance);

module.exports = router;
const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { authenticate } = require('../middleware/authMiddleware');

// GET /api/transactions
router.get('/', authenticate, transactionController.getTransactions);

// GET /api/transactions/:id
router.get('/:id', authenticate, transactionController.getTransactionById);

module.exports = router;
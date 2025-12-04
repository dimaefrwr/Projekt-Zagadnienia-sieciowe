const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const walletRoutes = require('./walletRoutes');
const exchangeRoutes = require('./exchangeRoutes');
const transactionRoutes = require('./transactionRoutes');
const nbpRoutes = require('./nbpRoutes');

router.use('/auth', authRoutes);
router.use('/wallet', walletRoutes);
router.use('/exchange', exchangeRoutes);
router.use('/transactions', transactionRoutes);
router.use('/currencies', nbpRoutes);

// Health check
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
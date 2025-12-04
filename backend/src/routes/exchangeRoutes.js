const express = require('express');
const router = express.Router();
const exchangeController = require('../controllers/exchangeController');
const { authenticate } = require('../middleware/authMiddleware');
const { validateBuy, validateSell, validate } = require('../middleware/validationMiddleware');

// GET /api/exchange/currencies (alias)
router.get('/currencies', exchangeController.getCurrencies);

// GET /api/exchange/historical
router.get('/historical', exchangeController.getHistoricalRates);

// POST /api/exchange/buy
router.post('/buy', authenticate, validateBuy, validate, exchangeController.buyForeignCurrency);

// POST /api/exchange/sell
router.post('/sell', authenticate, validateSell, validate, exchangeController.sellForeignCurrency);

module.exports = router;
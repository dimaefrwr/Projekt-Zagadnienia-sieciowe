const express = require('express');
const router = express.Router();
const nbpController = require('../controllers/nbpController');

// GET /api/currencies
router.get('/', nbpController.getCurrentRates);

// GET /api/currencies/historical?from=YYYY-MM-DD&to=YYYY-MM-DD
router.get('/historical', nbpController.getHistoricalRates);

// GET /api/currencies/:date
router.get('/:date', nbpController.getRateByDate);

module.exports = router;
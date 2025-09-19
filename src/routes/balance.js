const express = require('express');
const BalanceController = require('../controllers/balanceController');

const router = express.Router();

router.get('/:address', BalanceController.getBalance);

module.exports = router;

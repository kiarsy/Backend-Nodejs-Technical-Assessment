const express = require('express');
const TokenBalanceController = require('../controllers/tokenBalanceController');

const router = express.Router();

router.get('/:address/:tokenAddress', TokenBalanceController.getTokenBalance);

module.exports = router;

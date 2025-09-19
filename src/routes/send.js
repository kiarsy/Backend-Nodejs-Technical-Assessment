const express = require('express');
const SendController = require('../controllers/sendController');

const router = express.Router();

router.post('/', SendController.sendTransaction);

module.exports = router;

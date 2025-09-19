const express = require('express');
const NetworkController = require('../controllers/networkController');

const router = express.Router();

router.get('/', NetworkController.getNetwork);

module.exports = router;

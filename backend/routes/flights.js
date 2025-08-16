const express = require('express');
const router = express.Router();
const flightController = require('../controllers/flightController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/', authMiddleware, flightController.getFlights);

module.exports = router;
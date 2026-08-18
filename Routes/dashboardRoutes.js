const express = require('express');

const router = express.Router();

const {
    getDashboardSummary
} = require('../Controller/dashboardController');

const protect = require('../Middleware/authMiddleware');

router.get('/summary', protect, getDashboardSummary);

module.exports = router;
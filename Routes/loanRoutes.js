const express = require('express');

const router = express.Router();

const {
    getAllLoans,
    createLoan,
    returnLoan
} = require('../Controller/loanController');

const protect = require('../Middleware/authMiddleware');

router.get('/', protect, getAllLoans);

router.post('/', protect, createLoan);

router.put('/:id/return', protect, returnLoan);

module.exports = router;
const express = require('express');
const { register, login, getMe } = require('../Controller/authController');
const protect = require('../Middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', protect, getMe);

router.get('/profile', protect, (req, res) => {
    res.json({
        message: 'You are authenticated',
        user: req.user
    });
});

module.exports = router;
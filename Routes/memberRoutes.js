const express = require('express');

const router = express.Router();

const {
    getAllMembers,
    getMemberById,
    createMember,
    updateMember,
    deleteMember
} = require('../Controller/memberController');

const protect = require('../Middleware/authMiddleware');

router.get('/', protect, getAllMembers);
router.get('/:id', protect, getMemberById);
router.post('/', protect, createMember);
router.put('/:id', protect, updateMember);
router.delete('/:id', protect, deleteMember);

module.exports = router;
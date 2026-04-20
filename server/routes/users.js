const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// GET /api/users (Admin only usually, but maybe useful for assigning tickets)
router.get('/', authenticateToken, async (req, res) => {
    try {
        const users = await db.all(`SELECT id, name, email, role FROM users`);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

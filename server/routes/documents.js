const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');

// GET /api/documents
router.get('/', authenticateToken, async (req, res) => {
    try {
        const documents = await db.all(`SELECT * FROM documents ORDER BY category, title`);
        res.json(documents);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/documents (Admin only)
router.post('/', authenticateToken, requireRole('Admin'), async (req, res) => {
    try {
        const { title, description, category, link } = req.body;
        const result = await db.run(`
            INSERT INTO documents (title, description, category, link) 
            VALUES (?, ?, ?, ?)
        `, [title, description, category, link]);
        
        res.status(201).json({ message: 'Document added', id: result.lastID });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

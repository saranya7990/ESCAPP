const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

// GET /api/approvals (Get approvals for current user)
router.get('/', authenticateToken, async (req, res) => {
    try {
        const approvals = await db.all(`
            SELECT a.*, t.title as ticket_title 
            FROM approvals a
            JOIN tickets t ON a.ticket_id = t.id
            WHERE a.approver_id = ?
        `, [req.user.id]);
        res.json(approvals);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/approvals (Create an approval request)
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { ticket_id, approver_id } = req.body;
        const result = await db.run(`
            INSERT INTO approvals (ticket_id, approver_id) 
            VALUES (?, ?)
        `, [ticket_id, approver_id]);
        
        res.status(201).json({ message: 'Approval requested', id: result.lastID });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/approvals/:id
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const { status, comments } = req.body;
        // Verify this user is the approver
        const approval = await db.get(`SELECT * FROM approvals WHERE id = ?`, [req.params.id]);
        if (!approval) return res.status(404).json({ error: 'Not found' });
        if (approval.approver_id !== req.user.id && req.user.role !== 'Admin') {
            return res.status(403).json({ error: 'Unauthorized' });
        }

        await db.run(`
            UPDATE approvals 
            SET status = ?, comments = ?
            WHERE id = ?
        `, [status, comments, req.params.id]);
        
        res.json({ message: 'Approval updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

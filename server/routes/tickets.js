const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('../middleware/auth');

// GET /api/tickets (Get all tickets accessible to user)
router.get('/', authenticateToken, async (req, res) => {
    try {
        // If admin, show all. If employee, show only assigned or created by them.
        let tickets;
        if (req.user.role === 'Admin') {
            tickets = await db.all(`
                SELECT t.*, u1.name as creator_name, u2.name as assignee_name 
                FROM tickets t
                LEFT JOIN users u1 ON t.created_by = u1.id
                LEFT JOIN users u2 ON t.assigned_to = u2.id
                ORDER BY t.created_date DESC
            `);
        } else {
            tickets = await db.all(`
                SELECT t.*, u1.name as creator_name, u2.name as assignee_name 
                FROM tickets t
                LEFT JOIN users u1 ON t.created_by = u1.id
                LEFT JOIN users u2 ON t.assigned_to = u2.id
                WHERE t.created_by = ? OR t.assigned_to = ?
                ORDER BY t.created_date DESC
            `, [req.user.id, req.user.id]);
        }
        res.json(tickets);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST /api/tickets
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { title, description, priority, assigned_to } = req.body;
        const result = await db.run(`
            INSERT INTO tickets (title, description, priority, created_by, assigned_to) 
            VALUES (?, ?, ?, ?, ?)
        `, [title, description, priority || 'Medium', req.user.id, assigned_to || null]);
        
        res.status(201).json({ message: 'Ticket created', id: result.lastID });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET /api/tickets/:id
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const ticket = await db.get(`
            SELECT t.*, u1.name as creator_name, u2.name as assignee_name 
            FROM tickets t
            LEFT JOIN users u1 ON t.created_by = u1.id
            LEFT JOIN users u2 ON t.assigned_to = u2.id
            WHERE t.id = ?
        `, [req.params.id]);
        
        if (!ticket) return res.status(404).json({ error: 'Not found' });
        res.json(ticket);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT /api/tickets/:id
router.put('/:id', authenticateToken, async (req, res) => {
    try {
        const { status, priority, assigned_to } = req.body;
        await db.run(`
            UPDATE tickets 
            SET status = COALESCE(?, status), 
                priority = COALESCE(?, priority), 
                assigned_to = COALESCE(?, assigned_to)
            WHERE id = ?
        `, [status, priority, assigned_to, req.params.id]);
        
        res.json({ message: 'Ticket updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

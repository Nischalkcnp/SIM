const express = require('express');
const router = express.Router();
const db = require('../db');

const insertStmt = db.prepare('INSERT INTO products (sku, name, description, quantity, price) VALUES (?, ?, ?, ?, ?)');
const allStmt = db.prepare('SELECT * FROM products ORDER BY id DESC');
const getById = db.prepare('SELECT * FROM products WHERE id = ?');
const deleteStmt = db.prepare('DELETE FROM products WHERE id = ?');
const updateQty = db.prepare('UPDATE products SET quantity = ? WHERE id = ?');

router.get('/', (req, res) => {
  const rows = allStmt.all();
  res.json(rows);
});

router.post('/', (req, res) => {
  const { sku, name, description, quantity = 0, price = 0 } = req.body;
  if (!name) return res.status(400).json({ error: 'name required' });
  try {
    const info = insertStmt.run(sku || null, name, description || '', quantity, price);
    const product = getById.get(info.lastInsertRowid);
    res.status(201).json(product);
  } catch (e) {
    if (e.code === 'SQLITE_CONSTRAINT_UNIQUE') return res.status(400).json({ error: 'SKU must be unique' });
    res.status(500).json({ error: 'internal' });
  }
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const existing = getById.get(id);
  if (!existing) return res.status(404).json({ error: 'not found' });
  deleteStmt.run(id);
  res.json({ success: true });
});

router.patch('/:id/quantity', (req, res) => {
  const id = Number(req.params.id);
  const { quantity } = req.body;
  if (typeof quantity !== 'number') return res.status(400).json({ error: 'quantity must be number' });
  const existing = getById.get(id);
  if (!existing) return res.status(404).json({ error: 'not found' });
  updateQty.run(quantity, id);
  res.json(getById.get(id));
});

module.exports = router;
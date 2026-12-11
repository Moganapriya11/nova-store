const express = require('express');
const pool = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All cart & checkout routes require JWT authentication
router.use(authMiddleware);

// GET /api/cart
router.get('/', async (req, res) => {
  try {
    const [items] = await pool.query(
      `SELECT c.id, c.product_id, c.quantity, c.selected_color, c.selected_storage,
              p.name, p.price, p.image_url, p.brand
       FROM cart_items c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [req.user.id]
    );
    res.json({ items });
  } catch (err) {
    console.error('Get cart error:', err);
    res.status(500).json({ message: 'Failed to load cart.' });
  }
});

// POST /api/cart
router.post('/', async (req, res) => {
  try {
    const { product_id, quantity = 1, selected_color = 'Default', selected_storage = 'Standard' } = req.body;
    if (!product_id) {
      return res.status(400).json({ message: 'product_id is required.' });
    }

    const [existing] = await pool.query(
      'SELECT id, quantity FROM cart_items WHERE user_id = ? AND product_id = ? AND selected_color = ? AND selected_storage = ?',
      [req.user.id, product_id, selected_color, selected_storage]
    );

    if (existing.length > 0) {
      const newQty = existing[0].quantity + Number(quantity);
      await pool.query('UPDATE cart_items SET quantity = ? WHERE id = ?', [newQty, existing[0].id]);
      return res.json({ message: 'Cart updated.', id: existing[0].id, quantity: newQty });
    }

    const [result] = await pool.query(
      'INSERT INTO cart_items (user_id, product_id, quantity, selected_color, selected_storage) VALUES (?, ?, ?, ?, ?)',
      [req.user.id, product_id, quantity, selected_color, selected_storage]
    );
    res.status(201).json({ message: 'Added to cart.', id: result.insertId });
  } catch (err) {
    console.error('Add to cart error:', err);
    res.status(500).json({ message: 'Failed to add item to cart.' });
  }
});

// PUT /api/cart/:id
router.put('/:id', async (req, res) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1.' });
    }
    await pool.query('UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?', [
      quantity,
      req.params.id,
      req.user.id,
    ]);
    res.json({ message: 'Cart item updated.' });
  } catch (err) {
    console.error('Update cart error:', err);
    res.status(500).json({ message: 'Failed to update cart item.' });
  }
});

// DELETE /api/cart/:id
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [
      req.params.id,
      req.user.id,
    ]);
    res.json({ message: 'Item removed from cart.' });
  } catch (err) {
    console.error('Delete cart error:', err);
    res.status(500).json({ message: 'Failed to remove cart item.' });
  }
});

// GET /api/cart/orders
router.get('/orders', async (req, res) => {
  try {
    const [orders] = await pool.query(
      'SELECT id, total_amount, discount_amount, coupon_code, status, created_at FROM orders WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );

    if (orders.length === 0) {
      return res.json({ orders: [] });
    }

    const orderIds = orders.map((o) => o.id);
    const [orderItems] = await pool.query(
      `SELECT oi.order_id, oi.product_id, oi.quantity, oi.price_at_purchase,
              p.name, p.image_url, p.brand
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id IN (${orderIds.map(() => '?').join(',')})`,
      orderIds
    );

    const itemsByOrder = {};
    for (const item of orderItems) {
      if (!itemsByOrder[item.order_id]) itemsByOrder[item.order_id] = [];
      itemsByOrder[item.order_id].push(item);
    }

    const enriched = orders.map((order) => ({
      ...order,
      items: itemsByOrder[order.id] || [],
    }));

    res.json({ orders: enriched });
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ message: 'Failed to load orders.' });
  }
});

// POST /api/cart/checkout
router.post('/checkout', async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const { coupon_code } = req.body;

    const [items] = await conn.query(
      `SELECT c.product_id, c.quantity, c.selected_color, c.selected_storage,
              p.name, p.price, p.image_url, p.brand
       FROM cart_items c
       JOIN products p ON c.product_id = p.id
       WHERE c.user_id = ?`,
      [req.user.id]
    );

    if (items.length === 0) {
      await conn.rollback();
      return res.status(400).json({ message: 'Your cart is empty.' });
    }

    const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const discount = coupon_code === 'NOVA5000' && subtotal >= 10000 ? 5000 : 0;
    const total = Math.max(0, subtotal - discount);

    const [orderResult] = await conn.query(
      'INSERT INTO orders (user_id, total_amount, discount_amount, coupon_code) VALUES (?, ?, ?, ?)',
      [req.user.id, total, discount, coupon_code || null]
    );

    for (const item of items) {
      await conn.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES (?, ?, ?, ?)',
        [orderResult.insertId, item.product_id, item.quantity, item.price]
      );
    }

    await conn.query('DELETE FROM cart_items WHERE user_id = ?', [req.user.id]);
    await conn.commit();

    res.status(201).json({
      message: 'Order placed successfully!',
      orderId: orderResult.insertId,
      subtotal,
      discount,
      total,
      items,
    });
  } catch (err) {
    await conn.rollback();
    console.error('Checkout error:', err);
    res.status(500).json({ message: 'Checkout failed.' });
  } finally {
    conn.release();
  }
});

module.exports = router;

const express = require('express');
const pool = require('../db');

const router = express.Router();

// GET /api/products (Dynamic search, filtering, sorting, pagination)
router.get('/', async (req, res) => {
  try {
    const {
      search,
      category,
      brand,
      minPrice,
      maxPrice,
      rating,
      sort = 'popularity',
      featured,
      limit = 24,
      page = 1,
    } = req.query;

    const conditions = [];
    const params = [];

    if (search) {
      conditions.push('(name LIKE ? OR brand LIKE ? OR category LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    if (category) {
      const cats = category.split(',').map((c) => c.trim()).filter(Boolean);
      if (cats.length > 0) {
        conditions.push(`category IN (${cats.map(() => '?').join(',')})`);
        params.push(...cats);
      }
    }

    if (brand) {
      const brands = brand.split(',').map((b) => b.trim()).filter(Boolean);
      if (brands.length > 0) {
        conditions.push(`brand IN (${brands.map(() => '?').join(',')})`);
        params.push(...brands);
      }
    }

    if (minPrice) {
      conditions.push('price >= ?');
      params.push(Number(minPrice));
    }

    if (maxPrice) {
      conditions.push('price <= ?');
      params.push(Number(maxPrice));
    }

    if (rating) {
      conditions.push('rating >= ?');
      params.push(Number(rating));
    }

    if (featured === 'true') {
      conditions.push('is_featured = TRUE');
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    let orderClause = 'ORDER BY reviews_count DESC';
    if (sort === 'price_asc') orderClause = 'ORDER BY price ASC';
    else if (sort === 'price_desc') orderClause = 'ORDER BY price DESC';
    else if (sort === 'rating') orderClause = 'ORDER BY rating DESC';

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 24);
    const offset = (pageNum - 1) * limitNum;

    const [rows] = await pool.query(
      `SELECT * FROM products ${whereClause} ${orderClause} LIMIT ? OFFSET ?`,
      [...params, limitNum, offset]
    );

    const [[{ total }]] = await pool.query(
      `SELECT COUNT(*) AS total FROM products ${whereClause}`,
      params
    );

    res.json({
      products: rows,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    console.error('Products fetch error:', err);
    res.status(500).json({ message: 'Failed to fetch products.' });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.error('Product detail error:', err);
    res.status(500).json({ message: 'Failed to fetch product details.' });
  }
});

module.exports = router;

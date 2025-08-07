const { pool } = require('../config/db');

const ProductModel = {
  async countAll() {
    const [[{ total }]] = await pool.query('SELECT COUNT(*) AS total FROM Products');
    return total;
  },

  async getPage({ page = 1, limit = 10 }) {
    const offset = (page - 1) * limit;
    const [rows] = await pool.query(
      `SELECT p.ProductId, p.ProductName, c.CategoryName, c.CategoryId
       FROM Products p
       JOIN Categories c ON p.CategoryId = c.CategoryId
       ORDER BY p.ProductId DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query('SELECT * FROM Products WHERE ProductId = ?', [id]);
    return rows[0];
  },

  async create({ ProductName, CategoryId }) {
    await pool.query(
      'INSERT INTO Products (ProductName, CategoryId) VALUES (?, ?)',
      [ProductName, CategoryId]
    );
  },

  async update(id, { ProductName, CategoryId }) {
    await pool.query(
      'UPDATE Products SET ProductName = ?, CategoryId = ? WHERE ProductId = ?',
      [ProductName, CategoryId, id]
    );
  },

  async remove(id) {
    await pool.query('DELETE FROM Products WHERE ProductId = ?', [id]);
  }
};

module.exports = { ProductModel };

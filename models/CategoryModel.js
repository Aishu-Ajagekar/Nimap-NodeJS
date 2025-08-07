const { pool } = require('../config/db');

const CategoryModel = {
  async getAll() {
    const [rows] = await pool.query('SELECT * FROM Categories ORDER BY CategoryId DESC');
    return rows;
  },

  async getById(id) {
    const [rows] = await pool.query('SELECT * FROM Categories WHERE CategoryId = ?', [id]);
    return rows[0];
  },

  async create({ CategoryName }) {
    await pool.query('INSERT INTO Categories (CategoryName) VALUES (?)', [CategoryName]);
  },

  async update(id, { CategoryName }) {
    await pool.query('UPDATE Categories SET CategoryName = ? WHERE CategoryId = ?', [CategoryName, id]);
  },

  async remove(id) {
    await pool.query('DELETE FROM Categories WHERE CategoryId = ?', [id]);
  }
};

module.exports = { CategoryModel };

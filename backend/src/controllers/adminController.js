const pool = require("../db");

exports.addStore = async (req, res) => {
  const { name, address, owner_id } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO stores (name, address, owner_id) VALUES ($1,$2,$3) RETURNING *",
      [name, address, owner_id]
    );
    res.json({ success: true, store: result.rows[0] });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

const bcrypt = require("bcrypt");

exports.addUser = async (req, res) => {
  const { name, email, password, role, address } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO users (name, email, password, role, address) VALUES ($1,$2,$3,$4,$5) RETURNING id,name,email,role",
      [name, email, hashed, role, address]
    );
    res.json({ success: true, user: result.rows[0] });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

exports.dashboard = async (req, res) => {
  try {
    const usersCount = await pool.query("SELECT COUNT(*) FROM users");
    const storesCount = await pool.query("SELECT COUNT(*) FROM stores");
    const ratingsCount = await pool.query("SELECT COUNT(*) FROM ratings");

    res.json({
      success: true,
      stats: {
        users: usersCount.rows[0].count,
        stores: storesCount.rows[0].count,
        ratings: ratingsCount.rows[0].count,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.listUsers = async (req, res) => {
  const { name, email, role } = req.query;
  let query = "SELECT id, name, email, role, address FROM users WHERE 1=1";
  const params = [];
  
  if (name) {
    params.push(`%${name}%`);
    query += ` AND name ILIKE $${params.length}`;
  }
  if (email) {
    params.push(`%${email}%`);
    query += ` AND email ILIKE $${params.length}`;
  }
  if (role) {
    params.push(role);
    query += ` AND role=$${params.length}`;
  }

  try {
    const result = await pool.query(query, params);
    res.json({ success: true, users: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.listStores = async (req, res) => {
  const { name, address } = req.query;
  let query = `SELECT s.id, s.name, s.address, u.name as owner, s.avg_rating, s.rating_count 
               FROM stores s LEFT JOIN users u ON s.owner_id=u.id WHERE 1=1`;
  const params = [];

  if (name) {
    params.push(`%${name}%`);
    query += ` AND s.name ILIKE $${params.length}`;
  }
  if (address) {
    params.push(`%${address}%`);
    query += ` AND s.address ILIKE $${params.length}`;
  }

  try {
    const result = await pool.query(query, params);
    res.json({ success: true, stores: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

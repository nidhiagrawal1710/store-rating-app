const pool = require("../db");

exports.getStores = async (req, res) => {
  const { name, address } = req.query;
  let query = `SELECT s.id, s.name, s.address, s.avg_rating, s.rating_count
               FROM stores s WHERE 1=1`;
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

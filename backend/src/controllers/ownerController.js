
const pool = require("../db");

exports.getMyStore = async (req, res) => {
  const ownerId = req.user.id;

  try {
    const result = await pool.query(
      `SELECT s.id, s.name, s.address, s.avg_rating, s.rating_count
       FROM stores s 
       WHERE s.owner_id=$1`,
      [ownerId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "No store found for this owner" });
    }

    res.json({ success: true, store: result.rows[0] });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getStoreRatings = async (req, res) => {
  const ownerId = req.user.id;

  try {
    const store = await pool.query("SELECT id FROM stores WHERE owner_id=$1", [ownerId]);
    if (store.rows.length === 0) {
      return res.status(404).json({ error: "No store found for this owner" });
    }
    const storeId = store.rows[0].id;

    const result = await pool.query(
      `SELECT u.name, u.email, r.rating, r.updated_at AS rated_at
       FROM ratings r 
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id=$1`,
      [storeId]
    );

    res.json({ success: true, ratings: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

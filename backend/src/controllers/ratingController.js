
const pool = require("../db");

exports.rateStore = async (req, res) => {
  const userId = req.user.id; 
  const { storeId } = req.params;
  const { rating } = req.body;

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Rating must be between 1 and 5" });
  }

  try {
    await pool.query("BEGIN");

  
    const existing = await pool.query(
      "SELECT * FROM ratings WHERE user_id=$1 AND store_id=$2",
      [userId, storeId]
    );

    if (existing.rows.length === 0) {
      await pool.query(
        "INSERT INTO ratings (user_id, store_id, rating) VALUES ($1,$2,$3)",
        [userId, storeId, rating]
      );

      await pool.query(
        "UPDATE stores SET avg_rating = (avg_rating * rating_count + $1) / (rating_count + 1), rating_count = rating_count + 1 WHERE id=$2",
        [rating, storeId]
      );
    } else {
      const oldRating = existing.rows[0].rating;

      await pool.query(
      "UPDATE ratings SET rating=$1, updated_at=NOW() WHERE user_id=$2 AND store_id=$3",
      [rating, userId, storeId]
    );
      await pool.query(
        "UPDATE stores SET avg_rating = (avg_rating * rating_count - $1 + $2) / rating_count WHERE id=$3",
        [oldRating, rating, storeId]
      );
    }

    await pool.query("COMMIT");
    res.json({ success: true, message: "Rating submitted" });
  } catch (err) {
    await pool.query("ROLLBACK");
    res.status(500).json({ success: false, error: err.message });
  }
};
exports.myRatings = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query(
      'SELECT r.store_id, r.rating, r.updated_at, s.name AS store_name FROM ratings r JOIN stores s ON r.store_id = s.id WHERE r.user_id = $1',
      [userId]
    );
    res.json({ success: true, ratings: result.rows });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

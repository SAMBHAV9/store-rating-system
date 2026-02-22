const db = require("../config/db");

exports.getDashboard = (req, res) => {

  const ownerId = req.user.id;

  const sql = `
  SELECT users.name AS user_name, ratings.rating
  FROM ratings
  JOIN users ON users.id = ratings.user_id
  JOIN stores ON stores.id = ratings.store_id
  WHERE stores.owner_id = ?
  `;

  const avgSql = `
  SELECT AVG(ratings.rating) AS avg_rating
  FROM ratings
  JOIN stores ON stores.id = ratings.store_id
  WHERE stores.owner_id = ?
  `;

  db.query(sql, [ownerId], (err, users) => {

    db.query(avgSql, [ownerId], (err, avg) => {

      res.json({
        users,
        avgRating: avg[0].avg_rating
      });

    });

  });
};
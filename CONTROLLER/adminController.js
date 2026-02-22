const db = require("../config/db");


// ✅ DASHBOARD STATS
exports.getStats = (req, res) => {

  const stats = {};

  db.query("SELECT COUNT(*) AS users FROM users", (err, r1) => {

    stats.users = r1[0].users;

    db.query("SELECT COUNT(*) AS stores FROM stores", (err, r2) => {

      stats.stores = r2[0].stores;

      db.query("SELECT COUNT(*) AS ratings FROM ratings", (err, r3) => {

        stats.ratings = r3[0].ratings;

        res.json(stats);
      });
    });
  });
};



// ✅ ADD USER
exports.addUser = (req, res) => {

  const { name, email, password, address, role } = req.body;

  db.query(
    "INSERT INTO users (name,email,password,address,role) VALUES (?,?,?,?,?)",
    [name, email, password, address, role],
    () => res.send("User added")
  );
};



// ✅ ADD STORE
exports.addStore = (req, res) => {

  const { name, email, address, owner_id } = req.body;

  db.query(
    "INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)",
    [name, email, address, owner_id],
    () => res.send("Store added")
  );
};



// ✅ GET USERS WITH FILTER
exports.getUsers = (req, res) => {

  const { name = "", email = "", role = "" } = req.query;

  const sql = `
  SELECT id,name,email,address,role
  FROM users
  WHERE name LIKE ? AND email LIKE ? AND role LIKE ?
  `;

  db.query(sql, [`%${name}%`, `%${email}%`, `%${role}%`], (err, result) => {
    res.json(result);
  });
};



// ✅ GET STORES WITH RATINGS
exports.getStores = (req, res) => {

  const sql = `
  SELECT stores.*, AVG(ratings.rating) AS rating
  FROM stores
  LEFT JOIN ratings ON stores.id = ratings.store_id
  GROUP BY stores.id
  `;

  db.query(sql, (err, result) => res.json(result));
};



// ✅ USER DETAILS
exports.getUserDetails = (req, res) => {

  const sql = `
  SELECT users.*, AVG(ratings.rating) AS owner_rating
  FROM users
  LEFT JOIN stores ON users.id = stores.owner_id
  LEFT JOIN ratings ON stores.id = ratings.store_id
  WHERE users.id = ?
  `;

  db.query(sql, [req.params.id], (err, result) => res.json(result[0]));
};
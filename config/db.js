const mysql = require("mysql");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "store_rating"
});

db.connect((err) => {
  if (err) {
    console.log("❌ MySQL connection FAILED");
    console.log(err);
  } else {
    console.log("✅ MySQL CONNECTED");
  }
});

module.exports = db;
const db = require("../config/db");
const jwt = require("jsonwebtoken");


// REGISTER (PLAIN PASSWORD)
exports.register = (req, res) => {

  const { name, email, password, address, role } = req.body;

  db.query(
    "INSERT INTO users(name,email,password,address,role) VALUES (?,?,?,?,?)",
    [name, email, password, address, role],
    (err) => {
      if (err) return res.send(err);
      res.send("User registered");
    }
  );
};



// LOGIN (PLAIN PASSWORD — NO BCRYPT)
exports.login = (req, res) => {

  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=? AND password=?",
    [email, password],
    (err, result) => {

      if (err) return res.send(err);

      if (result.length === 0)
        return res.status(401).json({ message: "Invalid credentials" });

      const token = jwt.sign(
        { id: result[0].id, role: result[0].role },
        "secretkey"
      );

      res.json({
        token,
        role: result[0].role
      });
    }
  );
};
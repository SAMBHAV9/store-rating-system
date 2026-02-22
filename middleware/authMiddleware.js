const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {

  const token = req.headers["authorization"];

  if (!token) return res.send("Access denied");

  jwt.verify(token, "secret", (err, decoded) => {
    req.user = decoded;
    next();
  });
};


exports.isAdmin = (req, res, next) => {

  if (req.user.role !== "admin")
    return res.send("Admin only");

  next();
};
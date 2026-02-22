const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/user", require("./routes/userRoutes"));
app.use("/owner", require("./routes/ownerRoutes"));
app.use("/admin", require("./routes/adminRoutes"));
app.listen(5000, () => {
  console.log("Server running on port 5000");

  app.get("/create-user", async (req, res) => {

  const bcrypt = require("bcrypt");

  const hash = await bcrypt.hash("Admin@123", 10);

  app.get("/test-db", (req, res) => {
  db.query("SELECT 1", (err, result) => {
    if (err) return res.send("DB NOT CONNECTED");
    res.send("DB CONNECTED ✅");
  });
});
});
});
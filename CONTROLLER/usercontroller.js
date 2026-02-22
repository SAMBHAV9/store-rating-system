exports.updatePassword = async (req,res)=>{
  const bcrypt = require("bcrypt");
  const db = require("../config/db");

  const hash = await bcrypt.hash(req.body.password,10);

  db.query(
    "UPDATE users SET password=? WHERE id=?",
    [hash, req.user.id],
    ()=>res.send("✅ Password updated")
  );
};
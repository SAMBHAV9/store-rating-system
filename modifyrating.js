exports.submitRating = (req,res)=>{
  const db = require("../config/db");
  const {store_id,rating} = req.body;

  db.query(
    "SELECT * FROM ratings WHERE user_id=? AND store_id=?",
    [req.user.id,store_id],
    (err,result)=>{

      if(result.length>0){
        db.query(
          "UPDATE ratings SET rating=? WHERE user_id=? AND store_id=?",
          [rating,req.user.id,store_id],
          ()=>res.send("✅ Rating updated")
        );
      }else{
        db.query(
          "INSERT INTO ratings(user_id,store_id,rating) VALUES (?,?,?)",
          [req.user.id,store_id,rating],
          ()=>res.send("✅ Rating submitted")
        );
      }
    }
  );
};
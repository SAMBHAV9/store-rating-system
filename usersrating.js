exports.getStores = (req,res)=>{
  const db = require("../config/db");

  const {name,address} = req.query;

  let sql = `
  SELECT s.id,s.name,s.address,
  IFNULL(AVG(r.rating),0) AS overall_rating,
  (SELECT rating FROM ratings 
   WHERE user_id=? AND store_id=s.id) AS user_rating
  FROM stores s
  LEFT JOIN ratings r ON s.id=r.store_id
  WHERE 1=1`;

  if(name) sql += ` AND s.name LIKE '%${name}%'`;
  if(address) sql += ` AND s.address LIKE '%${address}%'`;

  sql += " GROUP BY s.id";

  db.query(sql,[req.user.id],(err,result)=>{
    res.json(result);
  });
};
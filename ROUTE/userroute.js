const router = require("express").Router();
const user = require("../controllers/userController");
const {verifyToken} = require("../middleware/authMiddleware");

router.put("/update-password",verifyToken,user.updatePassword);
router.get("/stores",verifyToken,user.getStores);
router.post("/rating",verifyToken,user.submitRating);

module.exports = router;
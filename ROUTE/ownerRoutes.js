const router = require("express").Router();
const owner = require("../controllers/ownerController");
const verifyToken = require("../middleware/verifyToken");

router.get("/dashboard", verifyToken, owner.getDashboard);
router.put("/update-password", verifyToken, owner.updatePassword);

module.exports = router;
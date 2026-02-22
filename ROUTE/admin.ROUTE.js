const router = require("express").Router();
const admin = require("../controllers/adminController");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

router.post("/add-user", verifyToken, isAdmin, admin.addUser);
router.post("/add-store", verifyToken, isAdmin, admin.addStore);

router.get("/dashboard", verifyToken, isAdmin, admin.dashboard);

router.get("/stores", verifyToken, isAdmin, admin.getStores);

router.get("/users", verifyToken, isAdmin, admin.getUsers);

router.get("/user/:id", verifyToken, isAdmin, admin.getUserById);

module.exports = router;
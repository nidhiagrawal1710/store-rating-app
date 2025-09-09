const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const requireRole = require("../middlewares/roleMiddleware");
const adminCtrl = require("../controllers/adminController");

router.post("/add-user", authMiddleware, requireRole("ADMIN"), adminCtrl.addUser);
router.post("/add-store", authMiddleware, requireRole("ADMIN"), adminCtrl.addStore);
router.get("/dashboard", authMiddleware, requireRole("ADMIN"), adminCtrl.dashboard);
router.get("/users", authMiddleware, requireRole("ADMIN"), adminCtrl.listUsers);
router.get("/stores", authMiddleware, requireRole("ADMIN"), adminCtrl.listStores);

module.exports = router;

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const requireRole = require("../middlewares/roleMiddleware");
const ownerCtrl = require("../controllers/ownerController");

router.get("/my-store", authMiddleware, requireRole("STORE_OWNER"), ownerCtrl.getMyStore);
router.get("/my-store/ratings", authMiddleware, requireRole("STORE_OWNER"), ownerCtrl.getStoreRatings);

module.exports = router;

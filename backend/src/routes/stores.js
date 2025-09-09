const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const requireRole = require("../middlewares/roleMiddleware");
const storeCtrl = require("../controllers/storeController");
const ratingCtrl = require("../controllers/ratingController");

router.get("/", authMiddleware, requireRole("USER", "ADMIN", "STORE_OWNER"), storeCtrl.getStores);
router.post("/:storeId/rate", authMiddleware, requireRole("USER"), ratingCtrl.rateStore);
router.get("/my-ratings", authMiddleware, requireRole("USER"), ratingCtrl.myRatings);

module.exports = router;

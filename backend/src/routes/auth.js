const express = require("express");
const router = express.Router();
const { signup, login ,updatePassword} = require("../controllers/authController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/update-password", authMiddleware, updatePassword);
router.post("/signup", signup);
router.post("/login", login);

module.exports = router;

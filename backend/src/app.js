const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());


const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("API is running ✅");
});

const adminRoutes = require("./routes/admin");
const storeRoutes = require("./routes/stores");

app.use("/admin", adminRoutes);
app.use("/stores", storeRoutes);

module.exports = app;
const ownerRoutes = require("./routes/owner");
app.use("/owner", ownerRoutes);

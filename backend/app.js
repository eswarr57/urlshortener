const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const urlRoutes = require("./routes/urlRoutes");
const { redirectUrl } = require("./controllers/urlController");

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
    res.send("URL Shortener Backend Running...");
});

app.use("/api/auth", authRoutes);

app.use("/api/urls", urlRoutes);

app.get("/:shortCode", redirectUrl);

module.exports = app;
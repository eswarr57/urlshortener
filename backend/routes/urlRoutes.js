const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createShortUrl,
    getMyUrls,
    getUrlStats
} = require("../controllers/urlController");

router.post("/", authMiddleware, createShortUrl);

router.get("/", authMiddleware, getMyUrls);

router.get("/:shortCode/stats", authMiddleware, getUrlStats);

module.exports = router;
const { v4: uuidv4 } = require("uuid");

const {
    readData,
    writeData
} = require("../utils/fileUtils");

const createShortUrl = (req, res) => {

    try {

        const {
            originalUrl,
            validity,
            customCode
        } = req.body;

        if (!originalUrl) {
            return res.status(400).json({
                message: "Original URL is required"
            });
        }

        const urls = readData("urls.json");

        const shortCode = customCode || uuidv4().substring(0, 6);

        const existing = urls.find(
            url => url.shortCode === shortCode
        );

        if (existing) {
            return res.status(400).json({
                message: "Short Code Already Exists"
            });
        }

        const expiresAt = new Date(
            Date.now() + (validity || 30) * 60000
        );

        const newUrl = {
            id: uuidv4(),
            originalUrl,
            shortCode,
            createdBy: req.user.id,
            createdAt: new Date(),
            expiresAt,
            clickCount: 0
        };

        urls.push(newUrl);

        writeData("urls.json", urls);

        res.status(201).json({
            message: "Short URL Created",
            shortUrl: `http://localhost:5000/${shortCode}`,
            data: newUrl
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const redirectUrl = (req, res) => {

    try {

        const { shortCode } = req.params;

        const urls = readData("urls.json");

        const clicks = readData("clicks.json");

        const url = urls.find(
            item => item.shortCode === shortCode
        );

        if (!url) {
            return res.status(404).json({
                message: "Short URL Not Found"
            });
        }

        if (new Date() > new Date(url.expiresAt)) {
            return res.status(400).json({
                message: "URL Expired"
            });
        }

        url.clickCount++;

        writeData("urls.json", urls);

        const click = {
            id: uuidv4(),
            urlId: url.id,
            timestamp: new Date(),
            ip: req.ip,
            browser: req.headers["user-agent"],
            referrer: req.headers.referer || "Direct"
        };

        clicks.push(click);

        writeData("clicks.json", clicks);

        res.redirect(url.originalUrl);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getMyUrls = (req, res) => {

    try {

        const urls = readData("urls.json");

        const userUrls = urls.filter(
            url => url.createdBy === req.user.id
        );

        res.status(200).json(userUrls);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

const getUrlStats = (req, res) => {

    try {

        const { shortCode } = req.params;

        const urls = readData("urls.json");

        const clicks = readData("clicks.json");

        const url = urls.find(
            item => item.shortCode === shortCode
        );

        if (!url) {
            return res.status(404).json({
                message: "URL Not Found"
            });
        }

        const clickHistory = clicks.filter(
            click => click.urlId === url.id
        );

        res.status(200).json({
            originalUrl: url.originalUrl,
            shortUrl: `http://localhost:5000/${url.shortCode}`,
            createdAt: url.createdAt,
            expiresAt: url.expiresAt,
            totalClicks: url.clickCount,
            clickHistory
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createShortUrl,
    redirectUrl,
    getMyUrls,
    getUrlStats
};
const express = require("express");
const Case = require("../models/Case");
const { verifyToken } = require("../middleware/auth.middleware");

const router = express.Router();

// CREATE CASE (REAL-TIME)
router.post("/", verifyToken, async (req, res) => {
    const io = req.app.get("io");

    const newCase = await Case.create({
        caseId: "CASE-" + Date.now(),
        ...req.body
    });

    // 🔥 send live update to all clients
    io.emit("new-case", newCase);

    res.json(newCase);
});

// GET CASES
router.get("/", verifyToken, async (req, res) => {
    const data = await Case.find();
    res.json(data);
});

module.exports = router;
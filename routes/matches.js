const express = require("express");
const router = express.Router();
const Match = require("../models/Match");
const { verifyToken, requireRole } = require("../middleware/auth");

// POST /matches - solo admin
router.post("/", verifyToken, requireRole("admin"), async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json(match);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /matches - requiere login (cualquier rol)
router.get("/", verifyToken, async (req, res) => {
  const matches = await Match.find()
    .populate("homeTeam", "name")
    .populate("awayTeam", "name");
  res.json(matches);
});

// GET /matches/:id - requiere login (cualquier rol)
router.get("/:id", verifyToken, async (req, res) => {
  const match = await Match.findById(req.params.id)
    .populate("homeTeam")
    .populate("awayTeam");
  res.json(match);
});

// PUT /matches/:id - solo admin
router.put("/:id", verifyToken, requireRole("admin"), async (req, res) => {
  const match = await Match.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(match);
});

// DELETE /matches/:id - solo admin
router.delete("/:id", verifyToken, requireRole("admin"), async (req, res) => {
  await Match.findByIdAndDelete(req.params.id);
  res.json({ message: "Partido eliminado" });
});

module.exports = router;

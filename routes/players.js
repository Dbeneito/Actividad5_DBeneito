const express = require("express");
const router = express.Router();
const Player = require("../models/Player");
const { verifyToken, requireRole } = require("../middleware/auth");

// POST /players - solo admin
router.post("/", verifyToken, requireRole("admin"), async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json(player);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /players - requiere login (cualquier rol)
router.get("/", verifyToken, async (req, res) => {
  const players = await Player.find()
    .populate("team", "name league stadium");
  res.json(players);
});

// GET /players/:id - requiere login (cualquier rol)
router.get("/:id", verifyToken, async (req, res) => {
  const player = await Player.findById(req.params.id)
    .populate("team");
  res.json(player);
});

// PUT /players/:id - solo admin
router.put("/:id", verifyToken, requireRole("admin"), async (req, res) => {
  const player = await Player.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(player);
});

// DELETE /players/:id - solo admin
router.delete("/:id", verifyToken, requireRole("admin"), async (req, res) => {
  await Player.findByIdAndDelete(req.params.id);
  res.json({ message: "Jugador eliminado" });
});

module.exports = router;

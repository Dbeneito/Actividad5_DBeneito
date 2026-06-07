const express = require("express");
const router = express.Router();
const Team = require("../models/Team");
const { verifyToken, requireRole } = require("../middleware/auth");

// POST /teams - solo admin
router.post("/", verifyToken, requireRole("admin"), async (req, res) => {
  try {
    const team = await Team.create(req.body);
    res.status(201).json(team);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /teams - público
router.get("/", async (req, res) => {
  const teams = await Team.find();
  res.json(teams);
});

// GET /teams/:id - público
router.get("/:id", async (req, res) => {
  const team = await Team.findById(req.params.id);
  res.json(team);
});

// PUT /teams/:id - solo admin
router.put("/:id", verifyToken, requireRole("admin"), async (req, res) => {
  const team = await Team.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(team);
});

// DELETE /teams/:id - solo admin
router.delete("/:id", verifyToken, requireRole("admin"), async (req, res) => {
  await Team.findByIdAndDelete(req.params.id);
  res.json({ message: "Equipo eliminado" });
});

module.exports = router;

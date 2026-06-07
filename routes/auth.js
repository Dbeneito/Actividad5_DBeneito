const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { verifyToken } = require("../middleware/auth");

// POST /auth/register
router.post("/register", async (req, res) => {

  try {

    const { username, password, role } = req.body;

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: "El nombre de usuario ya está en uso" });
    }

    const user = await User.create({ username, password, role });

    res.status(201).json({
      message: "Usuario registrado correctamente",
      user: { id: user._id, username: user.username, role: user.role }
    });

  } catch (error) {
    res.status(400).json({ error: error.message });
  }

});

// POST /auth/login
router.post("/login", async (req, res) => {

  try {

    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: "Credenciales incorrectas" });
    }

    const payload = { id: user._id, username: user.username, role: user.role };

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });

    res.json({ accessToken, refreshToken });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }

});

// POST /auth/refresh
router.post("/refresh", (req, res) => {

  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ error: "Refresh token no proporcionado" });
  }

  try {

    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const payload = { id: decoded.id, username: decoded.username, role: decoded.role };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });

    res.json({ accessToken });

  } catch (error) {
    return res.status(401).json({ error: "Refresh token inválido o expirado" });
  }

});

// GET /auth/me
router.get("/me", verifyToken, async (req, res) => {

  const user = await User.findById(req.user.id).select("-password");
  res.json(user);

});

module.exports = router;

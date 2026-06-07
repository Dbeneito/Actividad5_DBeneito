const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

  name: {
    type: String,
    required: [true, "El nombre del equipo es obligatorio"],
    minlength: [3, "El nombre debe tener al menos 3 caracteres"],
    maxlength: [40, "El nombre no puede superar los 40 caracteres"]
  },

  league: {
    type: String,
    enum: {
      values: ["LaLiga", "Premier", "Serie A", "Bundesliga", "Ligue 1"],
      message: "Liga no válida"
    },
    required: [true, "La liga es obligatoria"]
  },

  foundedYear: {
    type: Number,
    min: [1800, "Año de fundación no válido"],
    max: [2026, "Año de fundación no válido"]
  },

  stadium: {
    type: String,
    required: [true, "El estadio es obligatorio"]
  },

  active: {
    type: Boolean,
    default: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

module.exports = mongoose.model("Team", teamSchema);

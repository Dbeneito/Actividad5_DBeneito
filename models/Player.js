const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({

  name: {
    type: String,
    required: [true, "El nombre del jugador es obligatorio"],
    minlength: [3, "El nombre debe tener al menos 3 caracteres"]
  },

  position: {
    type: String,
    enum: {
      values: ["Portero", "Defensa", "Centrocampista", "Delantero"],
      message: "Posición no válida"
    },
    required: [true, "La posición es obligatoria"]
  },

  age: {
    type: Number,
    min: [16, "Edad mínima 16"],
    max: [45, "Edad máxima 45"]
  },

  number: {
    type: Number,
    min: [1, "Dorsal mínimo 1"],
    max: [99, "Dorsal máximo 99"]
  },

  isCaptain: {
    type: Boolean,
    default: false
  },

  debutDate: {
    type: Date
  },

  team: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: [true, "El jugador debe pertenecer a un equipo"]
  }

});

module.exports = mongoose.model("Player", playerSchema);

const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema({

  homeTeam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: [true, "Equipo local obligatorio"]
  },

  awayTeam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Team",
    required: [true, "Equipo visitante obligatorio"]
  },

  competition: {
    type: String,
    enum: {
      values: ["Liga", "Copa", "Champions", "Amistoso"],
      message: "Competición no válida"
    },
    required: [true, "La competición es obligatoria"]
  },

  homeGoals: {
    type: Number,
    min: [0, "Los goles no pueden ser negativos"],
    default: 0
  },

  awayGoals: {
    type: Number,
    min: [0, "Los goles no pueden ser negativos"],
    default: 0
  },

  played: {
    type: Boolean,
    default: false
  },

  matchDate: {
    type: Date,
    required: [true, "La fecha del partido es obligatoria"]
  }

});

module.exports = mongoose.model("Match", matchSchema);

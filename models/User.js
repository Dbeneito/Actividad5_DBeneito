const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({

  username: {
    type: String,
    required: [true, "El nombre de usuario es obligatorio"],
    unique: true,
    minlength: [3, "El nombre de usuario debe tener al menos 3 caracteres"],
    maxlength: [30, "El nombre de usuario no puede superar los 30 caracteres"]
  },

  password: {
    type: String,
    required: [true, "La contraseña es obligatoria"],
    minlength: [6, "La contraseña debe tener al menos 6 caracteres"]
  },

  role: {
    type: String,
    enum: {
      values: ["user", "admin"],
      message: "Rol no válido"
    },
    default: "user"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }

});

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);

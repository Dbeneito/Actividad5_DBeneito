const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

connectDB();

app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/teams", require("./routes/teams"));
app.use("/players", require("./routes/players"));
app.use("/matches", require("./routes/matches"));

app.get("/", (req, res) => {
  res.json({ message: "API de futbolistas funcionando" });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});

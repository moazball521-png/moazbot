const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Bot Alive ✅");
});

app.listen(3001);
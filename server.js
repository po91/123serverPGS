const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// endpoint sprawdzający czy serwer żyje
app.get("/ping", (req, res) => {
  res.status(200).send("OK");
});

// (opcjonalnie) info
app.get("/", (req, res) => {
  res.send("🎮 Serwer gry działa");
});

app.listen(PORT, () => {
  console.log("✅ Serwer gry uruchomiony na porcie", PORT);
});

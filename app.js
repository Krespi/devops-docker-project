const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const dataDir = path.join(__dirname, "data");
const counterFile = path.join(dataDir, "counter.txt");

function ensureData() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  if (!fs.existsSync(counterFile)) fs.writeFileSync(counterFile, "0", "utf8");
}

app.get("/", (req, res) => {
  res.send("Hello DevOps 🚀");
});

app.get("/hit", (req, res) => {
  ensureData();
  const count = Number(fs.readFileSync(counterFile, "utf8") || "0") + 1;
  fs.writeFileSync(counterFile, String(count), "utf8");
  res.json({ hits: count });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
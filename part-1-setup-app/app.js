const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
const VERSION = "1.0";
const SHOP = "Annai Tea Shop";

const menu = [
  { item: "Tea", price: 10 },
  { item: "Coffee", price: 15 },
  { item: "Bun Butter", price: 25 }
];

app.get("/", (req, res) => {
  const rows = menu.map((m) => `<li>${m.item} – ₹${m.price}</li>`).join("");
  res.send(`<html><body style="font-family:sans-serif;text-align:center;padding:40px">
    <h1>☕ ${SHOP}</h1>
    <ul style="list-style:none;font-size:24px;padding:0">${rows}</ul>
    <small>Version ${VERSION}</small>
  </body></html>`);
});

app.get("/health", (req, res) => res.json({ status: "ok", version: VERSION }));

app.listen(PORT, () => console.log(`${SHOP} running on port ${PORT}`));

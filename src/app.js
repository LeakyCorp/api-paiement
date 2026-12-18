/**
 * Point d'entrée API Paiement - DémoCorp
 * ⚠️ Dépôt de démonstration pédagogique, aucune valeur réelle n'est présente.
 */
const express = require("express");

const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok", env: process.env.NODE_ENV });
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`API Paiement démarrée sur le port ${process.env.PORT || 3000}`);
});

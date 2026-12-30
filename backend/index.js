const express = require("express");

const app = express();
const port = process.env.PORT || 5000;

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Gaza Tenders API listening on port ${port}`);
});

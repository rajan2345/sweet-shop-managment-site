const express = require("express");
const routes = require("./routes");
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

module.exports = app;

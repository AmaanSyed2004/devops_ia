const express = require( "express");
const fs = require( "fs");
const winston = require( "winston");

const app = express();

if (!fs.existsSync("logs")) {
  fs.mkdirSync("logs");
}

const logger = winston.createLogger({
  transports: [new winston.transports.File({ filename: "logs/api.log" })],
  format: winston.format.json()
});

app.get("/", (req, res) => {
  logger.info({ route: "/", status: 200, message: "Hello World" });
  res.send("Hello World");
});

app.get("/users", (req, res) => {
  logger.info({ route: "/users", status: 200, message: "Fetched users" });
  res.json([{ id: 1, name: "Amaan" }]);
});

app.get("/error", (req, res) => {
  logger.error({ route: "/error", status: 500, message: "Simulated error" });
  res.status(500).send("Simulated error");
});

app.listen(3000, () => console.log("API running on http://localhost:3000"));

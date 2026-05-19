const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const dotenv = require("dotenv");
const usersRoutes = require("./routes/user.route");
const connectDB = require("./config/db");
dotenv.config();

const app = express();

app.use(express.json());
app.use(morgan("dev"));

const port = process.env.PORT;
const dbUrl = process.env.MONGODB_URL;

app.use("/api/providers", usersRoutes);

app.use((req, res) => {
  return res.status(404).json({ message: "Route not found" });
});
app.use((req, res) => {
  console.error("unhandled error:", error);
  return res.status(500).json({ message: "internal server error" });
});

app.listen(port, () => {
  connectDB();
  console.log(`server is running on port ${port}`);
});

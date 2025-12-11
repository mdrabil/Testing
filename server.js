import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(express.json());

// 🟢 MongoDB Connect
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: "fintech_wallet",
  })
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// 🟢 Test Route
app.get("/", (req, res) => {
  res.send(process.env.MESSAGE || "Hello from import backend!");
});

// 🟢 Server Start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

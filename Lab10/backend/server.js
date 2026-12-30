import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import postsRouter from "./routes/posts.js";

const app = express();
const port = Number(process.env.PORT || 5000);
const mongoUri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/blog-app";

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173"
  })
);
app.use(express.json({ limit: "8mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 });
});

app.use("/api/posts", postsRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ message: "Request body must be valid JSON." });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({ message: "Request body is too large." });
  }

  console.error(error);
  return res.status(500).json({ message: "Internal server error." });
});

async function startServer() {
  try {
    await mongoose.connect(mongoUri);
    app.listen(port, () => {
      console.log(`Blog API listening on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Unable to connect to MongoDB:", error);
    process.exitCode = 1;
  }
}

startServer();

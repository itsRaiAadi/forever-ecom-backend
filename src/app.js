import express from "express";
import cors from "cors";
import ProductRouter from "./routes/product.routes.js";

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Health Check
app.get("/health", (req, res) => {
  return res.status(200).json({
    status: "OK",
    uptime: process.uptime(),
  });
});

// Routes

// Product Routes
app.use("/product/api", ProductRouter);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error !",
  });
});

export default app;

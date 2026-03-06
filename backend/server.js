import 'dotenv/config';
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";

// Route Imports
import authRoutes from "./routes/auth.js";
import reportRoutes from "./routes/report.js";
import symptomRoutes from "./routes/symptoms.js";
import consultationRoutes from "./routes/consultation.js";
import xrayRoutes from "./routes/xray.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Debug check (important for AI analyzer)
console.log("OPENAI KEY LOADED:", process.env.OPENAI_API_KEY ? "YES" : "NO");

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "*", // In production replace with frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Health Check Route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "MedInsight Secure API is running",
  });
});

// Routes
app.use("/api", authRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/symptoms", symptomRoutes);
app.use("/api/consultation", consultationRoutes);
app.use("/api/xray", xrayRoutes);

// Start Server AFTER MongoDB connection
const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });

    server.on("error", (error) => {
      if (error.code === "EADDRINUSE") {
        console.error(`❌ Port ${PORT} is already in use.`);
      } else {
        console.error("❌ Server error:", error);
      }
    });

  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
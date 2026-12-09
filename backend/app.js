import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.js";
import roomRoutes from "./routes/rooms.js";
import errorHandler from "./middleware/errorHandler.js";
import { expressCorsOptions } from "./config/cors.js";
import { apiLimiter } from "./utils/rate-limiter.js";

const app = express();

// Render terminates TLS at a proxy; required for rate limiting to see real client IPs
app.set("trust proxy", 1);

app.use(helmet());
app.use(cors(expressCorsOptions));
app.use(cookieParser());
app.use(express.json());

app.use("/api", apiLimiter);

app.get("/", (req, res) => {
  res.json({
    message: "PeerScript Backend is running!",
    version: "4.0.0",
    status: "healthy",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "Not found" });
});

app.use(errorHandler);

export default app;

import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import roomRouter from "./routes/rooms.routes.js";
import healthcheckRouter from "./routes/healthcheck.routes.js";
import errorHandler from "./middleware/error-handler.middleware.js";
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

app.use("/", healthcheckRouter);
app.use("/api/auth", authRouter);
app.use("/api/rooms", roomRouter);

app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "Not found" });
});

app.use(errorHandler);

export default app;

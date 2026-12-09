import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
import validateRequest from "../middleware/validate-request.middleware.js";
import {
  register,
  login,
  getMe,
  logout,
} from "../controllers/auth.controller.js";
import { loginValidator, registerValidator } from "../validators/index.js";
import { authLimiter } from "../utils/rate-limiter.js";

const router = express.Router();

router.post(
  "/register",
  authLimiter,
  registerValidator,
  validateRequest,
  register,
);

router.post("/login", authLimiter, loginValidator, validateRequest, login);

router.get("/me", authenticate, getMe);
router.post("/logout", logout);

export default router;

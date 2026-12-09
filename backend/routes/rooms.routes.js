import express from "express";
import { requireAuth, optionalAuth } from "../middleware/auth.middleware.js";
import validateRequest from "../middleware/validate-request.middleware.js";
import {
  createRoomValidator,
  updateRoomValidator,
} from "../validators/index.js";
import {
  createRoom,
  getRooms,
  getRoom,
  updateRoom,
  deleteRoom,
} from "../controllers/room.controller.js";

const router = express.Router();

router.post("/", requireAuth, createRoomValidator, validateRequest, createRoom);

router.get("/", requireAuth, getRooms);

router.get("/:roomId", optionalAuth, getRoom);

router.put(
  "/:roomId",
  requireAuth,
  updateRoomValidator,
  validateRequest,
  updateRoom,
);

router.delete("/:roomId", requireAuth, deleteRoom);

export default router;

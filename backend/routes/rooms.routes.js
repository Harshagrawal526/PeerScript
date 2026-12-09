import express from "express";
import { authenticate } from "../middleware/auth.middleware.js";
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

router.use(authenticate);

router.post("/", createRoomValidator, validateRequest, createRoom);

router.get("/", getRooms);

router.get("/:roomId", getRoom);

router.put("/:roomId", updateRoomValidator, validateRequest, updateRoom);

router.delete("/:roomId", deleteRoom);

export default router;

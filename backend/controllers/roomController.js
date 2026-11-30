import Room from "../models/Room.js";

// Handles the creator field whether or not it has been populated.
const isCreator = (room, userId) => {
  if (!room.creator || !userId) return false;
  const creatorId = room.creator._id || room.creator;
  return creatorId.toString() === userId;
};

const nextUntitledName = async (creatorId) => {
  const untitledRooms = await Room.find({
    creator: creatorId,
    name: { $regex: /^Untitled Project( \d+)?$/i },
  }).select("name");

  let maxNumber = 0;
  untitledRooms.forEach((room) => {
    if (room.name === "Untitled Project") {
      maxNumber = Math.max(maxNumber, 1);
    } else {
      const match = room.name.match(/^Untitled Project (\d+)$/i);
      if (match) {
        maxNumber = Math.max(maxNumber, parseInt(match[1]));
      }
    }
  });

  return `Untitled Project ${maxNumber + 1}`;
};

// POST /api/rooms
export const createRoom = async (req, res) => {
  let { name, isPublic, code } = req.body;

  if (!name || name.trim() === "") {
    name = await nextUntitledName(req.user.id);
  }

  const room = await Room.create({
    name,
    creator: req.user.id,
    isPublic,
    code: code || { html: "", css: "", js: "" },
  });

  res.status(201).json({
    success: true,
    room: {
      _id: room._id,
      name: room.name,
      isPublic: room.isPublic,
      createdAt: room.createdAt,
    },
  });
};

// GET /api/rooms
export const getRooms = async (req, res) => {
  const rooms = await Room.find({ creator: req.user.id })
    .select("name isPublic updatedAt createdAt")
    .sort({ updatedAt: -1 });

  res.json({ success: true, rooms });
};

// GET /api/rooms/:id
export const getRoom = async (req, res) => {
  const room = await Room.findById(req.params.roomId).populate(
    "creator",
    "username",
  );

  if (!room) {
    return res.status(404).json({
      success: false,
      message: "Room not found",
    });
  }

  if (!room.isPublic && !isCreator(room, req.user && req.user.id)) {
    return res.status(403).json({
      success: false,
      message: "This room is private",
    });
  }

  res.json({
    success: true,
    room: {
      _id: room._id,
      name: room.name,
      isPublic: room.isPublic,
      creator: room.creator,
      code: room.code,
      updatedAt: room.updatedAt,
      createdAt: room.createdAt,
    },
  });
};

// PUT /api/rooms/:id
export const updateRoom = async (req, res) => {
  const room = await Room.findById(req.params.roomId);

  if (!room) {
    return res.status(404).json({
      success: false,
      message: "Room not found",
    });
  }

  if (!isCreator(room, req.user.id)) {
    return res.status(403).json({
      success: false,
      message: "Not authorized to update this room",
    });
  }

  room.name = req.body.name;
  await room.save();

  res.json({
    success: true,
    room: {
      _id: room._id,
      name: room.name,
    },
  });
};

// DELETE /api/rooms/:id
export const deleteRoom = async (req, res) => {
  const room = await Room.findById(req.params.roomId);

  if (!room) {
    return res.status(404).json({
      success: false,
      message: "Room not found",
    });
  }

  if (!isCreator(room, req.user.id)) {
    return res.status(403).json({
      success: false,
      message: "Not authorized to delete this room",
    });
  }

  await room.deleteOne();

  res.json({
    success: true,
    message: "Room deleted successfully",
  });
};

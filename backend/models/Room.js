import mongoose from "mongoose";

const RoomSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
      unique: true, // builds the index
    },
    name: {
      type: String,
      default: "Untitled Project",
      trim: true,
      maxlength: 50,
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    code: {
      html: {
        type: String,
        default: "",
      },
      css: {
        type: String,
        default: "",
      },
      js: {
        type: String,
        default: "",
      },
    },
    isPublic: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("Room", RoomSchema);

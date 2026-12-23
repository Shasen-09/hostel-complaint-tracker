const mongoose = require("mongoose");


const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    room: {
      type: Number,
      default: null,
    },
    role: {
      type: String,
      enum: ["resident", "admin"],
      default: "resident"
    }
  }, { timestamps: true }
);

const userModel = mongoose.model("User", UserSchema);

module.exports = userModel;
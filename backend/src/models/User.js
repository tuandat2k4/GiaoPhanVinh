import mongoose from "mongoose";
import { nextId } from "./Counter.js";

const userSchema = new mongoose.Schema(
  {
    _id: { type: Number },
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: { type: String, required: true, select: false },
    phone: { type: String, default: "" },
    role: {
      type: String,
      enum: ["admin", "editor", "author", "contributor"],
      default: "contributor",
    },
    status: {
      type: String,
      enum: ["active", "locked", "pending"],
      default: "pending",
    },
    avatar: { type: String, default: "" },
    last_login: { type: Date, default: null },

    refreshToken: { type: String, default: "" },
    resetOtp: { type: String, default: "" },
    resetOtpExpire: { type: Date, default: null },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    versionKey: false,
  },
);

userSchema.pre("validate", async function () {
  if (this.isNew && this._id == null) {
    this._id = await nextId("users");
  }
});

const User = mongoose.model("User", userSchema);

export default User;

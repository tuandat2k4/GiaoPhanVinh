import mongoose from "mongoose";
import { nextId } from "./Counter.js";

const dioceseSchema = new mongoose.Schema(
  {
    _id: { type: Number },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    image: { type: String, default: "" },
    status: { type: String, enum: ["active", "hidden"], default: "active" },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    versionKey: false,
  },
);

dioceseSchema.pre("validate", async function () {
  if (this.isNew && this._id == null) {
    this._id = await nextId("dioceses");
  }
});

const Diocese = mongoose.model("Diocese", dioceseSchema);

export default Diocese;

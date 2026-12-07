import mongoose from "mongoose";
import { nextId } from "./Counter.js";

const categorySchema = new mongoose.Schema(
  {
    _id: { type: Number },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    parent_id: { type: Number, default: null },
    status: { type: String, enum: ["active", "hidden"], default: "active" },
    sort_order: { type: Number, default: 0 },
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    show_in_menu: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    deleted_at: { type: Date, default: null },
    deleted_by: { type: String, default: "" },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    versionKey: false,
  },
);

categorySchema.pre("validate", async function () {
  if (this.isNew && this._id == null) {
    this._id = await nextId("categories");
  }
});

const Category = mongoose.model("Category", categorySchema);

export default Category;

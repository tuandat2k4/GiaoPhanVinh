import mongoose from "mongoose";
import { nextId } from "./Counter.js";

const postSchema = new mongoose.Schema(
  {
    _id: { type: Number },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, default: "" },
    content: { type: String, default: "" },
    image: { type: String, default: "" },
    alt_text: { type: String, default: "" },
    category_id: { type: Number, default: null },
    author: { type: String, default: "" },
    tags: { type: String, default: "" },
    meta_title: { type: String, default: "" },
    meta_description: { type: String, default: "" },
    keywords: { type: String, default: "" },
    status: {
      type: String,
      enum: ["draft", "pending", "published"],
      default: "draft",
    },
    views: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    show_home: { type: Boolean, default: true },
    allow_comment: { type: Boolean, default: true },
    published_at: { type: Date, default: null },
    deleted_at: { type: Date, default: null },
    deleted_by: { type: String, default: "" },
  },
  {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" },
    versionKey: false,
  },
);

postSchema.pre("validate", async function () {
  if (this.isNew && this._id == null) {
    this._id = await nextId("posts");
  }
});

const Post = mongoose.model("Post", postSchema);

export default Post;

import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Category from "../models/Category.js";
import Post from "../models/Post.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const readDump = (fileName) => {
  const file = path.join(__dirname, "../../dump", fileName);
  return JSON.parse(fs.readFileSync(file, "utf-8"));
};

const run = async () => {
  await connectDB();

  const categories = readDump("categories.json");
  const posts = readDump("posts.json");

  await Category.deleteMany({});
  await Post.deleteMany({});
  await mongoose.connection
    .collection("counters")
    .deleteMany({ _id: { $in: ["categories", "posts"] } });

  const categoryDocs = categories.map((r) => ({
    _id: r.id,
    name: r.name,
    slug: r.slug,
    parent_id: r.parent_id ?? null,
    status: r.status ?? "active",
    sort_order: r.sort_order ?? 0,
    image: r.image ?? "",
    description: r.description ?? "",
    show_in_menu: r.show_in_menu ?? true,
    featured: r.featured ?? false,
    created_at: r.created_at ? new Date(r.created_at) : new Date(),
  }));

  const postDocs = posts.map((r) => ({
    _id: r.id,
    title: r.title,
    slug: r.slug,
    excerpt: r.excerpt ?? "",
    content: r.content ?? "",
    image: r.image ?? "",
    alt_text: r.alt_text ?? "",
    category_id: r.category_id ?? null,
    author: r.author ?? "",
    tags: r.tags ?? "",
    meta_title: r.meta_title ?? "",
    meta_description: r.meta_description ?? "",
    keywords: r.keywords ?? "",
    status: r.status ?? "draft",
    views: r.views ?? 0,
    featured: r.featured ?? false,
    show_home: r.show_home ?? true,
    allow_comment: r.allow_comment ?? true,
    published_at: r.published_at ? new Date(r.published_at) : null,
    created_at: r.created_at ? new Date(r.created_at) : new Date(),
    updated_at: r.updated_at ? new Date(r.updated_at) : new Date(),
  }));

  await Category.insertMany(categoryDocs);
  await Post.insertMany(postDocs);

  const counters = mongoose.connection.collection("counters");
  await counters.updateOne(
    { _id: "categories" },
    { $set: { seq: categories.length } },
    { upsert: true },
  );
  await counters.updateOne(
    { _id: "posts" },
    { $set: { seq: posts.length } },
    { upsert: true },
  );

  console.log(
    `Đã nạp ${categoryDocs.length} chuyên mục và ${postDocs.length} bài viết.`,
  );

  await mongoose.disconnect();
};

run().catch((error) => {
  console.error("Seed thất bại:", error.message);
  process.exit(1);
});

import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const run = async () => {
  await connectDB();

  const file = path.join(__dirname, "../../dump/users.json");
  const raw = fs.readFileSync(file, "utf-8");
  const rows = JSON.parse(raw);

  await User.deleteMany({});
  await mongoose.connection.collection("counters").deleteMany({ _id: "users" });

  const docs = rows.map((r) => ({
    _id: r.id,
    name: r.name,
    email: r.email,
    password: r.password,
    phone: r.phone ?? "",
    role: r.role ?? "contributor",
    status: r.status ?? "active",
    avatar: r.avatar ?? "",
    last_login: r.last_login ? new Date(r.last_login) : null,
    created_at: r.created_at ? new Date(r.created_at) : new Date(),
  }));

  await User.insertMany(docs);

  await mongoose.connection
    .collection("counters")
    .updateOne(
      { _id: "users" },
      { $set: { seq: rows.length } },
      { upsert: true },
    );

  console.log(`Đã nạp ${docs.length} người dùng.`);
  await mongoose.disconnect();
};

run().catch((error) => {
  console.error("Seed thất bại:", error.message);
  process.exit(1);
});

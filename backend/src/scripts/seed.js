import "dotenv/config";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Diocese from "../models/Diocese.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const run = async () => {
  await connectDB();

  const file = path.join(__dirname, "../../dump/dioceses.json");
  const raw = fs.readFileSync(file, "utf-8");
  const rows = JSON.parse(raw);

  await Diocese.deleteMany({});
  await mongoose.connection
    .collection("counters")
    .deleteMany({ _id: "dioceses" });

  const docs = rows.map((r) => ({
    _id: r.id,
    name: r.name,
    slug: r.slug,
    image: r.image ?? "",
    status: r.status ?? "active",
  }));

  await Diocese.insertMany(docs);

  await mongoose.connection
    .collection("counters")
    .updateOne(
      { _id: "dioceses" },
      { $set: { seq: rows.length } },
      { upsert: true },
    );

  console.log(`Đã nạp ${docs.length} Giáo hạt.`);
  await mongoose.disconnect();
};

run().catch((error) => {
  console.error("Seed thất bại:", error.message);
  process.exit(1);
});

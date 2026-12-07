import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";
import { hashPassword } from "../utils/bcrypt.js";

const run = async () => {
  await connectDB();

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error("Thiếu ADMIN_EMAIL hoặc ADMIN_PASSWORD trong file .env");
    process.exit(1);
  }

  const existed = await User.findOne({ email });

  if (existed) {
    await User.updateOne(
      { _id: existed._id },
      {
        $set: {
          password: await hashPassword(password),
          role: "admin",
          status: "active",
        },
      },
    );
    console.log(`Đã cập nhật mật khẩu cho admin: ${email}`);
  } else {
    await User.create({
      name: "Quản trị viên",
      email,
      password: await hashPassword(password),
      role: "admin",
      status: "active",
    });
    console.log(`Đã tạo tài khoản admin: ${email}`);
  }

  await mongoose.disconnect();
};

run().catch((error) => {
  console.error("Seed thất bại:", error.message);
  process.exit(1);
});

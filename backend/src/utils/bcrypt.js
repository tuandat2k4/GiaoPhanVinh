import bcrypt from "bcryptjs";
import crypto from "crypto";

const SALT_ROUNDS = 10;

export const hashPassword = async (password) =>
  bcrypt.hash(password, SALT_ROUNDS);

export const comparePassword = async (password, hashedPassword) =>
  bcrypt.compare(password, hashedPassword);

export const hashToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

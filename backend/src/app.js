import express from "express";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";

import categoryRoutes from "./routes/category.routes.js";
import postRoutes from "./routes/post.routes.js";
import dioceseRoutes from "./routes/diocese.routes.js";
import authRoutes from "./routes/auth.routes.js";

import { notFound, errorHandler } from "./middleware/errorHandler.js";
import { RES_CODE } from "./constants/responseCode.constant.js";
import { formatResponse } from "./utils/response.util.js";

const app = express();

app.set("trust proxy", 1);

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((s) => s.trim());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);
app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.get("/api/health", (req, res) => {
  res.json(
    formatResponse(RES_CODE.SUCCESS, "Server đang chạy", {
      status: "ok",
      time: new Date().toISOString(),
    }),
  );
});

app.use("/api/categories", categoryRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/dioceses", dioceseRoutes);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;

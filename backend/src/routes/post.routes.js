import { Router } from "express";
import * as controller from "../controllers/post.controller.js";
import {
  validateDto,
  validateParamsDto,
  validateQueryDto,
} from "../middleware/validate.middleware.js";
import { protect, restrictTo } from "../middleware/auth.middleware.js";
import {
  createPostDto,
  listPostQueryDto,
  updatePostDto,
} from "../dtos/post.dto.js";
import { idParamDto } from "../dtos/common.dto.js";

const router = Router();

router.get("/trash", protect, restrictTo("admin"), controller.getTrash);
router.get("/slug/:slug", controller.getBySlug);

router.get("/", validateQueryDto(listPostQueryDto), controller.getAll);
router.get(
  "/:id",
  validateParamsDto(idParamDto("ID bài viết")),
  controller.getById,
);

router.post(
  "/",
  protect,
  restrictTo("admin"),
  validateDto(createPostDto),
  controller.create,
);
router.put(
  "/:id",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID bài viết")),
  validateDto(updatePostDto),
  controller.update,
);
router.delete(
  "/:id",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID bài viết")),
  controller.remove,
);
router.post(
  "/:id/restore",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID bài viết")),
  controller.restore,
);
router.delete(
  "/:id/purge",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID bài viết")),
  controller.purge,
);

export default router;

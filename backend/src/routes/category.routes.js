import { Router } from "express";
import * as controller from "../controllers/category.controller.js";
import {
  validateDto,
  validateParamsDto,
  validateQueryDto,
} from "../middleware/validate.middleware.js";
import { protect, restrictTo } from "../middleware/auth.middleware.js";
import {
  createCategoryDto,
  listCategoryQueryDto,
  updateCategoryDto,
} from "../dtos/category.dto.js";
import { idParamDto } from "../dtos/common.dto.js";

const router = Router();

router.get("/trash", protect, restrictTo("admin"), controller.getTrash);
router.get("/slug/:slug", controller.getBySlug);

router.get("/", validateQueryDto(listCategoryQueryDto), controller.getAll);
router.get(
  "/:id",
  validateParamsDto(idParamDto("ID chuyên mục")),
  controller.getById,
);

router.post(
  "/",
  protect,
  restrictTo("admin"),
  validateDto(createCategoryDto),
  controller.create,
);
router.put(
  "/:id",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID chuyên mục")),
  validateDto(updateCategoryDto),
  controller.update,
);
router.delete(
  "/:id",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID chuyên mục")),
  controller.remove,
);
router.post(
  "/:id/restore",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID chuyên mục")),
  controller.restore,
);
router.delete(
  "/:id/purge",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID chuyên mục")),
  controller.purge,
);

export default router;

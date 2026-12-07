import { Router } from "express";
import * as controller from "../controllers/diocese.controller.js";
import {
  validateDto,
  validateParamsDto,
} from "../middleware/validate.middleware.js";
import { protect, restrictTo } from "../middleware/auth.middleware.js";
import { createDioceseDto, updateDioceseDto } from "../dtos/diocese.dto.js";
import { idParamDto } from "../dtos/common.dto.js";

const router = Router();

router.get("/", controller.getAll);
router.get(
  "/:id",
  validateParamsDto(idParamDto("ID Giáo hạt")),
  controller.getById,
);

router.post(
  "/",
  protect,
  restrictTo("admin"),
  validateDto(createDioceseDto),
  controller.create,
);
router.put(
  "/:id",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID Giáo hạt")),
  validateDto(updateDioceseDto),
  controller.update,
);
router.delete(
  "/:id",
  protect,
  restrictTo("admin"),
  validateParamsDto(idParamDto("ID Giáo hạt")),
  controller.remove,
);

export default router;

import { Router } from "express";
import * as controller from "../controllers/auth.controller.js";
import { validateDto } from "../middleware/validate.middleware.js";
import { protect } from "../middleware/auth.middleware.js";
import {
  forgotPasswordDto,
  loginDto,
  resetPasswordDto,
} from "../dtos/auth.dto.js";

const router = Router();

router.post("/login", validateDto(loginDto), controller.login);
router.post("/refresh", controller.refresh);

router.post("/logout", controller.logout);

router.get("/me", protect, controller.me);

router.post(
  "/forgot-password",
  validateDto(forgotPasswordDto),
  controller.forgotPassword,
);
router.post(
  "/reset-password",
  validateDto(resetPasswordDto),
  controller.resetPassword,
);

export default router;

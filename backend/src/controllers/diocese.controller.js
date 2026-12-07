import * as service from "../services/diocese.service.js";
import { ok, fail } from "../utils/response.util.js";

export const getAll = async (req, res) => {
  const data = await service.getAll();
  return ok(res, "Lấy danh sách Giáo hạt thành công", data);
};

export const getById = async (req, res) => {
  const item = await service.getById(req.params.id);
  if (!item) return fail(res, 404, "Không tìm thấy Giáo hạt");
  return ok(res, "Lấy Giáo hạt thành công", item);
};

export const create = async (req, res) => {
  const item = await service.create(req.body);
  return res.status(201).json({
    success: true,
    code: 0,
    message: "Tạo Giáo hạt thành công",
    data: item,
  });
};

export const update = async (req, res) => {
  const item = await service.update(req.params.id, req.body);
  if (!item) return fail(res, 404, "Không tìm thấy Giáo hạt");
  return ok(res, "Cập nhật Giáo hạt thành công", item);
};

export const remove = async (req, res) => {
  const deleted = await service.remove(req.params.id);
  if (!deleted) return fail(res, 404, "Không tìm thấy Giáo hạt");
  return ok(res, "Đã xoá Giáo hạt");
};

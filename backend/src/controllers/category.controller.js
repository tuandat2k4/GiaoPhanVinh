import * as service from "../services/category.service.js";
import { ok, fail } from "../utils/response.util.js";

export const getAll = async (req, res) => {
  const data = await service.getAll(req.validatedQuery);
  return ok(res, "Lấy danh sách chuyên mục thành công", data);
};

export const getTrash = async (req, res) => {
  const data = await service.getTrash();
  return ok(res, "Lấy thùng rác thành công", data);
};

export const getById = async (req, res) => {
  const item = await service.getById(req.params.id);
  if (!item) return fail(res, 404, "Không tìm thấy chuyên mục");
  return ok(res, "Lấy chuyên mục thành công", item);
};

export const getBySlug = async (req, res) => {
  const item = await service.getBySlug(req.params.slug);
  if (!item) return fail(res, 404, "Không tìm thấy chuyên mục");
  return ok(res, "Lấy chuyên mục thành công", item);
};

export const create = async (req, res) => {
  const item = await service.create(req.body);
  return res.status(201).json({
    success: true,
    code: 0,
    message: "Tạo chuyên mục thành công",
    data: item,
  });
};

export const update = async (req, res) => {
  const item = await service.update(req.params.id, req.body);
  if (!item) return fail(res, 404, "Không tìm thấy chuyên mục");
  return ok(res, "Cập nhật chuyên mục thành công", item);
};

export const remove = async (req, res) => {
  const deleted = await service.remove(
    req.params.id,
    req.body?.deleted_by ?? "",
  );
  if (!deleted) return fail(res, 404, "Không tìm thấy chuyên mục");
  return ok(res, "Đã chuyển chuyên mục vào thùng rác");
};

export const restore = async (req, res) => {
  const restored = await service.restore(req.params.id);
  if (!restored) {
    return fail(res, 404, "Không tìm thấy chuyên mục trong thùng rác");
  }
  return ok(res, "Đã khôi phục chuyên mục");
};

export const purge = async (req, res) => {
  const deleted = await service.purge(req.params.id);
  if (!deleted) {
    return fail(res, 404, "Không tìm thấy chuyên mục trong thùng rác");
  }
  return ok(res, "Đã xoá vĩnh viễn chuyên mục");
};

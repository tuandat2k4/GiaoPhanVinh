import Category from "../models/Category.js";
import Post from "../models/Post.js";
import ApiError from "../utils/ApiError.js";
import { RES_CODE } from "../constants/responseCode.constant.js";

const toPlain = (doc) => {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : doc;
  return { ...obj, id: obj._id };
};

const decorate = async (list) => {
  if (!list || list.length === 0) {
    return [];
  }

  const parentIds = list.map((c) => c.parent_id).filter(Boolean);
  const parents = await Category.find({ _id: { $in: parentIds } }).lean();
  const parentMap = new Map(parents.map((p) => [p._id, p.name]));

  const counts = await Post.aggregate([
    {
      $match: {
        deleted_at: null,
        category_id: { $in: list.map((c) => c._id) },
      },
    },
    { $group: { _id: "$category_id", total: { $sum: 1 } } },
  ]);
  const countMap = new Map(counts.map((c) => [c._id, c.total]));

  return list.map((c) => ({
    ...c,
    id: c._id,
    parent_name: c.parent_id ? (parentMap.get(c.parent_id) ?? null) : null,
    post_count: countMap.get(c._id) ?? 0,
  }));
};

export const getAll = async ({ status, show_in_menu, parent_id } = {}) => {
  const filter = { deleted_at: null };

  if (status) {
    filter.status = status;
  }

  if (show_in_menu !== undefined && show_in_menu !== "") {
    filter.show_in_menu = show_in_menu === "true";
  }

  if (parent_id !== undefined && parent_id !== null && parent_id !== "") {
    if (parent_id === "null" || parent_id === "root") {
      filter.parent_id = null;
    } else {
      filter.parent_id = Number(parent_id);
    }
  }

  const categories = await Category.find(filter)
    .sort({ sort_order: 1, _id: 1 })
    .lean();

  return decorate(categories);
};

export const getTrash = async () => {
  const list = await Category.find({ deleted_at: { $ne: null } })
    .sort({ deleted_at: -1 })
    .lean();

  return decorate(list);
};

export const getById = async (id) => {
  const item = await Category.findOne({
    _id: Number(id),
    deleted_at: null,
  }).lean();

  if (!item) {
    return null;
  }

  const [result] = await decorate([item]);
  return result;
};

export const getBySlug = async (slug) => {
  const item = await Category.findOne({ slug, deleted_at: null }).lean();

  if (!item) {
    return null;
  }

  const [result] = await decorate([item]);
  return result;
};

export const create = async (data) => {
  const existed = await Category.findOne({ slug: data.slug });

  if (existed) {
    throw new ApiError(
      "Slug đã tồn tại, vui lòng chọn slug khác.",
      409,
      RES_CODE.DUPLICATE,
    );
  }

  const created = await Category.create(data);
  return toPlain(created);
};

export const update = async (id, data) => {
  const current = await Category.findOne({ _id: Number(id), deleted_at: null });

  if (!current) {
    return null;
  }

  if (data.slug && data.slug !== current.slug) {
    const existed = await Category.findOne({ slug: data.slug });

    if (existed) {
      throw new ApiError(
        "Slug đã tồn tại, vui lòng chọn slug khác.",
        409,
        RES_CODE.DUPLICATE,
      );
    }
  }

  const updated = await Category.findByIdAndUpdate(
    current._id,
    { $set: data },
    { returnDocument: "after", runValidators: true },
  );

  return toPlain(updated);
};

export const remove = async (id, deletedBy = "") => {
  const result = await Category.updateOne(
    { _id: Number(id), deleted_at: null },
    { $set: { deleted_at: new Date(), deleted_by: deletedBy } },
  );

  return result.modifiedCount > 0;
};

export const restore = async (id) => {
  const result = await Category.updateOne(
    { _id: Number(id), deleted_at: { $ne: null } },
    { $set: { deleted_at: null, deleted_by: "" } },
  );

  return result.modifiedCount > 0;
};

export const purge = async (id) => {
  const result = await Category.deleteOne({
    _id: Number(id),
    deleted_at: { $ne: null },
  });

  return result.deletedCount > 0;
};

import Post from "../models/Post.js";
import Category from "../models/Category.js";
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

  const categoryIds = list.map((p) => p.category_id).filter(Boolean);
  const categories = await Category.find({ _id: { $in: categoryIds } }).lean();
  const nameMap = new Map(categories.map((c) => [c._id, c.name]));

  return list.map((p) => ({
    ...p,
    id: p._id,
    category_name: p.category_id ? (nameMap.get(p.category_id) ?? null) : null,
  }));
};

export const getAll = async ({
  status,
  category_id,
  slug,
  featured,
  limit,
  offset,
} = {}) => {
  const filter = { deleted_at: null };

  if (status) {
    filter.status = status;
  }

  if (slug) {
    filter.slug = slug;
  }

  if (category_id !== undefined && category_id !== null && category_id !== "") {
    if (category_id === "null" || category_id === "root") {
      filter.category_id = null;
    } else {
      filter.category_id = Number(category_id);
    }
  }

  if (featured !== undefined && featured !== "") {
    filter.featured = featured === "true";
  }

  let query = Post.find(filter).sort({ created_at: -1, _id: -1 });

  if (limit) {
    query = query.limit(limit);
  }

  if (offset) {
    query = query.skip(offset);
  }

  const posts = await query.lean();

  return decorate(posts);
};

export const getTrash = async () => {
  const list = await Post.find({ deleted_at: { $ne: null } })
    .sort({ deleted_at: -1 })
    .lean();

  return decorate(list);
};

export const getById = async (id) => {
  const item = await Post.findOne({
    _id: Number(id),
    deleted_at: null,
  }).lean();

  if (!item) {
    return null;
  }

  const [result] = await decorate([item]);
  return result;
};

export const getBySlug = async (slug, preview = false) => {
  const filter = { slug, deleted_at: null };

  if (!preview) {
    filter.status = "published";
    filter.published_at = { $ne: null, $lte: new Date() };
  }

  const item = await Post.findOne(filter).lean();

  if (!item) {
    return null;
  }

  const [result] = await decorate([item]);
  return result;
};

export const create = async (data) => {
  const existed = await Post.findOne({ slug: data.slug });

  if (existed) {
    throw new ApiError(
      "Slug đã tồn tại, vui lòng chọn slug khác.",
      409,
      RES_CODE.DUPLICATE,
    );
  }

  const payload = { ...data };

  if (payload.status === "published" && !payload.published_at) {
    payload.published_at = new Date();
  }

  const created = await Post.create(payload);
  return toPlain(created);
};

export const update = async (id, data) => {
  const current = await Post.findOne({ _id: Number(id), deleted_at: null });

  if (!current) {
    return null;
  }

  if (data.slug && data.slug !== current.slug) {
    const existed = await Post.findOne({ slug: data.slug });

    if (existed) {
      throw new ApiError(
        "Slug đã tồn tại, vui lòng chọn slug khác.",
        409,
        RES_CODE.DUPLICATE,
      );
    }
  }

  const payload = { ...data };

  if (payload.status === "published" && !payload.published_at) {
    payload.published_at = current.published_at ?? new Date();
  }

  const updated = await Post.findByIdAndUpdate(
    current._id,
    { $set: payload },
    { returnDocument: "after", runValidators: true },
  );

  return toPlain(updated);
};

export const remove = async (id, deletedBy = "") => {
  const result = await Post.updateOne(
    { _id: Number(id), deleted_at: null },
    { $set: { deleted_at: new Date(), deleted_by: deletedBy } },
  );

  return result.modifiedCount > 0;
};

export const restore = async (id) => {
  const result = await Post.updateOne(
    { _id: Number(id), deleted_at: { $ne: null } },
    { $set: { deleted_at: null, deleted_by: "" } },
  );

  return result.modifiedCount > 0;
};

export const purge = async (id) => {
  const result = await Post.deleteOne({
    _id: Number(id),
    deleted_at: { $ne: null },
  });

  return result.deletedCount > 0;
};

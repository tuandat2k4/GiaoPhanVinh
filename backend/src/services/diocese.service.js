import Diocese from "../models/Diocese.js";
import ApiError from "../utils/ApiError.js";
import { RES_CODE } from "../constants/responseCode.constant.js";

const toPlain = (doc) => {
  if (!doc) return null;
  const obj = doc.toObject ? doc.toObject() : doc;
  return { ...obj, id: obj._id };
};

export const getAll = async () => {
  const list = await Diocese.find().sort({ name: 1, _id: 1 }).lean();
  return list.map(toPlain);
};

export const getById = async (id) => {
  const item = await Diocese.findOne({ _id: Number(id) }).lean();
  return item ? { ...item, id: item._id } : null;
};

export const create = async (data) => {
  const existed = await Diocese.findOne({ slug: data.slug });

  if (existed) {
    throw new ApiError(
      "Slug đã tồn tại, vui lòng chọn slug khác.",
      409,
      RES_CODE.DUPLICATE,
    );
  }

  const created = await Diocese.create(data);
  return toPlain(created);
};

export const update = async (id, data) => {
  const current = await Diocese.findOne({ _id: Number(id) });

  if (!current) {
    return null;
  }

  if (data.slug && data.slug !== current.slug) {
    const existed = await Diocese.findOne({ slug: data.slug });

    if (existed) {
      throw new ApiError(
        "Slug đã tồn tại, vui lòng chọn slug khác.",
        409,
        RES_CODE.DUPLICATE,
      );
    }
  }

  const updated = await Diocese.findByIdAndUpdate(
    current._id,
    { $set: data },
    { returnDocument: "after", runValidators: true },
  );

  return toPlain(updated);
};

export const remove = async (id) => {
  const result = await Diocese.deleteOne({ _id: Number(id) });
  return result.deletedCount > 0;
};

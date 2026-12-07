import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

const Counter = mongoose.model("Counter", counterSchema);

export const nextId = async (collectionName) => {
  const counter = await Counter.findByIdAndUpdate(
    collectionName,
    { $inc: { seq: 1 } },
    { returnDocument: "after", upsert: true },
  );

  return counter.seq;
};

export default Counter;

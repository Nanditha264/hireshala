import Manager from "../models/manager.model.js";
import Counter from "../models/counter.model.js";

export const generateManagerID = async (session) => {
  const counter = await Counter.findOneAndUpdate(
    { _id: "managerID" },
    { $inc: { seq: 1 } },
    {
      new: true,
      upsert: true,
      session,
      setDefaultsOnInsert: true,
    }
  );

  return `HSMG-${String(counter.seq).padStart(3, "0")}`;
};

export const createManager = async (managerData, session) => {
  const [manager] = await Manager.create(
    [managerData],
    { session }
  );

  return manager;
};

export const findManagerByUserId = async (userId) => {
  return Manager.findOne({ userId });
};

export default {
  generateManagerID,
  createManager,
  findManagerByUserId,
};


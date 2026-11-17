import ManagedHiringRequest from "../models/managed-hiring.model.js";

const escapeRegex = (string = "") => string.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, String.raw`\$&`);

export const createManagedHiringRequest = async (requestData) => {
  return ManagedHiringRequest.create(requestData);
};

export const findManagedHiringRequests = async ({ search, status, page = 1, limit = 10 }) => {
  const query = {};

  if (search) {
    const escaped = escapeRegex(search.trim());
    query.$or = [
      { "company.name": { $regex: escaped, $options: "i" } },
      { "company.contactPersonName": { $regex: escaped, $options: "i" } },
      { "company.workEmail": { $regex: escaped, $options: "i" } },
      { "company.phone": { $regex: escaped, $options: "i" } },
      { "hiring.jobRole": { $regex: escaped, $options: "i" } },
    ];
  }

  if (status) {
    query.status = status;
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [enquiries, totalRecords] = await Promise.all([
    ManagedHiringRequest.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .lean(),
    ManagedHiringRequest.countDocuments(query),
  ]);

  return {
    enquiries,
    pagination: {
      currentPage: Number(page),
      limit: Number(limit),
      totalRecords,
      totalPages: Math.ceil(totalRecords / Number(limit)) || 1,
    },
  };
};

export const findManagedHiringRequestById = async (id) => {
  return ManagedHiringRequest.findById(id).lean();
};

export const updateManagedHiringRequestStatusById = async (id, status) => {
  return ManagedHiringRequest.findByIdAndUpdate(
    id,
    { $set: { status } },
    { new: true, runValidators: true },
  ).lean();
};

import { randomBytes } from "node:crypto";

export const buildStudentId = (userId) => {
  const value = String(userId || "");
  return value ? `HS${value.slice(-6).toUpperCase()}` : "";
};

export const generateStudentId = () =>
  `HS${randomBytes(3).toString("hex").toUpperCase()}`;

export const isStudentIdDuplicateError = (error) =>
  error?.code === 11000 &&
  (error.keyPattern?.studentId === 1 ||
    Object.hasOwn(error.keyValue || {}, "studentId"));

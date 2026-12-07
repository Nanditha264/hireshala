import { randomBytes } from "node:crypto";

export const buildPrefixedId = (userId, prefix) => {
  const value = String(userId || "");
  return value ? `${prefix}${value.slice(-6).toUpperCase()}` : "";
};

export const generatePrefixedId = (prefix) =>
  `${prefix}${randomBytes(3).toString("hex").toUpperCase()}`;

export const isDuplicateErrorForField = (error, field) =>
  error?.code === 11000 &&
  (error.keyPattern?.[field] === 1 ||
    Object.hasOwn(error.keyValue || {}, field));

export const buildStudentId = (userId) => buildPrefixedId(userId, "HS");

export const generateStudentId = () => generatePrefixedId("HS");

export const isStudentIdDuplicateError = (error) =>
  isDuplicateErrorForField(error, "studentId");

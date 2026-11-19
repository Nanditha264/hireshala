
import mongoose from "mongoose";

import { ROLES } from "../../../../constants/roles.constant.js";
import ApiError from "../../../../utils/apiError.util.js";

import {
  findUserByEmail,
  createUser,
} from "../../../auth/repositories/auth.repository.js";

import {
  generateManagerID,
  createManager as createManagerDocument,
} from "../repositories/manager.repository.js";

const createManager = async (data) => {
  const session = await mongoose.startSession();

  try {
    let managerResponse;

    await session.withTransaction(async () => {
      // 1. Check whether email already exists
      const existingUser = await findUserByEmail(
        data.email,
        session
      );

      if (existingUser) {
        throw new ApiError(
          409,
          "An account with this email already exists",
          "EMAIL_ALREADY_EXISTS"
        );
      }

      // 2. Generate unique Manager ID
      const managerID = await generateManagerID(session);

      // 3. Create User account
      const user = await createUser(
        {
          email: data.email,
          password: data.password,
          role: ROLES.MANAGER,
          provider: "LOCAL",
          isEmailVerified: true,
          isActive: data.status === "active",
        },
        session
      );

      // 4. Create Manager profile
      const manager = await createManagerDocument(
        {
          userId: user._id,
          managerID,
          fullName: data.fullName,
          mobileNumber: data.mobileNumber,
          expiryDate: data.expiryDate
            ? new Date(`${data.expiryDate}T00:00:00.000Z`)
            : null,
        },
        session
      );

      // 5. Construct a safe response
      managerResponse = {
        _id: manager._id,
        userId: user._id,
        managerID: manager.managerID,
        fullName: manager.fullName,
        email: user.email,
        mobileNumber: manager.mobileNumber,
        status: user.isActive ? "active" : "inactive",
        expiryDate: manager.expiryDate,
        createdAt: manager.createdAt,
      };
    });

    return managerResponse;
  } catch (error) {
    // Preserve known application errors
    if (error instanceof ApiError) {
      throw error;
    }

    // Handle unique index violations
    if (error.code === 11000) {
      throw new ApiError(
        409,
        "An account with this email or Manager ID already exists",
        "DUPLICATE_MANAGER"
      );
    }

    throw error;
  } finally {
    await session.endSession();
  }
};

export default {
  createManager,
};

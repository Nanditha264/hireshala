import test from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import bcrypt from "bcrypt";

import connectDB from "../src/config/db.config.js";
import User from "../src/modules/auth/models/user.model.js";
import AdminProfile from "../src/modules/admin/settings/models/adminProfile.model.js";
import OTP from "../src/modules/auth/models/otp.model.js";
import { registerAdmin } from "../src/modules/admin/services/signup.service.js";
import { loginUser } from "../src/modules/auth/services/login.service.js";
import { sendOtp } from "../src/modules/auth/services/otp.service.js";
import { verifyOtpService } from "../src/modules/auth/services/verifyotp.service.js";

// Make sure we connect to the database
process.env.SKIP_DB_CONNECTION = "false";

test.describe("Super Admin Authentication and Verification Tests", () => {
  const testEmail = "test-superadmin@hireshala.com";
  const testBusinessEmail = "test-business@hireshala.com";
  const testPhone = "+19999999999";
  const testPassword = "SuperPassword@123";

  test.before(async () => {
    // 1. Connect to MongoDB
    await connectDB();

    // 2. Clean up any existing test records
    await User.deleteMany({ email: { $in: [testEmail, "second-admin@hireshala.com"] } });
    await AdminProfile.deleteMany({ officialBusinessEmail: { $in: [testBusinessEmail, "second-business@hireshala.com"] } });
    await OTP.deleteMany({ email: { $in: [testBusinessEmail, testPhone, "second-business@hireshala.com", "+18888888888"] } });
  });

  test.after(async () => {
    // Clean up test records
    await User.deleteMany({ email: { $in: [testEmail, "second-admin@hireshala.com"] } });
    await AdminProfile.deleteMany({ officialBusinessEmail: { $in: [testBusinessEmail, "second-business@hireshala.com"] } });
    await OTP.deleteMany({ email: { $in: [testBusinessEmail, testPhone, "second-business@hireshala.com", "+18888888888"] } });
    await mongoose.connection.close();
  });

  test("1. Send OTP for Email and Phone should generate OTP records", async () => {
    const emailResult = await sendOtp({
      email: testBusinessEmail,
      purpose: "REGISTER",
    });
    assert.ok(emailResult);

    const phoneResult = await sendOtp({
      phone: testPhone,
      purpose: "PHONE_VERIFICATION",
    });
    assert.ok(phoneResult);

    // Verify OTP records exist in DB
    const emailOtpRecord = await OTP.findOne({ email: testBusinessEmail, purpose: "REGISTER" });
    assert.ok(emailOtpRecord);

    const phoneOtpRecord = await OTP.findOne({ email: testPhone, purpose: "PHONE_VERIFICATION" });
    assert.ok(phoneOtpRecord);
  });

  test("2. Verify OTP should mark OTP records as verified", async () => {
    // Since we cannot decrypt the random OTP, we'll manually set a known OTP hash for testing
    const testOtpCode = "123456";
    const otpHash = await bcrypt.hash(testOtpCode, 10);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // Update the existing OTP records with the known hash
    await OTP.updateOne(
      { email: testBusinessEmail, purpose: "REGISTER" },
      { $set: { otpHash, expiresAt, isVerified: false, attempts: 0 } }
    );

    await OTP.updateOne(
      { email: testPhone, purpose: "PHONE_VERIFICATION" },
      { $set: { otpHash, expiresAt, isVerified: false, attempts: 0 } }
    );

    // Verify Email OTP
    const verifyEmailResult = await verifyOtpService({
      email: testBusinessEmail,
      otp: testOtpCode,
      purpose: "REGISTER",
    });
    assert.equal(verifyEmailResult.message, "OTP verified successfully");

    // Verify Phone OTP
    const verifyPhoneResult = await verifyOtpService({
      phone: testPhone,
      otp: testOtpCode,
      purpose: "PHONE_VERIFICATION",
    });
    assert.equal(verifyPhoneResult.message, "OTP verified successfully");

    // Check that isVerified is true in DB
    const emailOtpRecord = await OTP.findOne({ email: testBusinessEmail, purpose: "REGISTER" });
    assert.equal(emailOtpRecord.isVerified, true);

    const phoneOtpRecord = await OTP.findOne({ email: testPhone, purpose: "PHONE_VERIFICATION" });
    assert.equal(phoneOtpRecord.isVerified, true);
  });

  test("3. Register Super Admin with verified OTPs should succeed", async () => {
    // Perform Super Admin Registration
    const signupData = {
      organizationName: "HireShala Testing Corp",
      officialBusinessEmail: testBusinessEmail,
      companyWebsite: "https://testing.hireshala.com",
      country: "United States",
      stateProvince: "California",
      fullName: "Test Super Admin",
      designation: "Platform Tester",
      phone: testPhone,
      email: testEmail,
      password: testPassword,
      confirmPassword: testPassword,
    };

    const result = await registerAdmin(signupData);
    assert.ok(result.user);
    assert.equal(result.user.email, testEmail);
    assert.equal(result.user.role, "admin");
    assert.equal(result.user.isEmailVerified, true);

    assert.ok(result.adminProfile);
    assert.equal(result.adminProfile.name, "Test Super Admin");
    assert.equal(result.adminProfile.organizationName, "HireShala Testing Corp");

    // Check that OTP records are cleaned up/deleted
    const emailOtpRecord = await OTP.findOne({ email: testBusinessEmail, purpose: "REGISTER" });
    assert.equal(emailOtpRecord, null);

    const phoneOtpRecord = await OTP.findOne({ email: testPhone, purpose: "PHONE_VERIFICATION" });
    assert.equal(phoneOtpRecord, null);
  });

  test("4. Registering a second Super Admin should fail (Singleton Constraint)", async () => {
    // Pre-create verified OTPs to bypass verification check
    const testOtpCode = "123456";
    const otpHash = await bcrypt.hash(testOtpCode, 10);
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const secondBusinessEmail = "second-business@hireshala.com";
    const secondPhone = "+18888888888";
    const secondEmail = "second-admin@hireshala.com";

    await OTP.create({
      email: secondBusinessEmail,
      purpose: "REGISTER",
      otpHash,
      expiresAt,
      isVerified: true,
    });

    await OTP.create({
      email: secondPhone,
      purpose: "PHONE_VERIFICATION",
      otpHash,
      expiresAt,
      isVerified: true,
    });

    const secondSignupData = {
      organizationName: "Another Corp",
      officialBusinessEmail: secondBusinessEmail,
      companyWebsite: "",
      country: "United States",
      stateProvince: "New York",
      fullName: "Second Admin",
      designation: "Product Manager",
      phone: secondPhone,
      email: secondEmail,
      password: testPassword,
      confirmPassword: testPassword,
    };

    await assert.rejects(
      async () => {
        await registerAdmin(secondSignupData);
      },
      /A Super Admin has already been registered on this platform.|An admin profile already exists. Only one admin is allowed./
    );

    // Clean up second OTPs
    await OTP.deleteMany({ email: { $in: [secondBusinessEmail, secondPhone] } });
  });

  test("5. Logging in with Admin credentials via shared login service should succeed", async () => {
    const loginResult = await loginUser(
      {
        email: testEmail,
        password: testPassword,
      },
      {
        ipAddress: "127.0.0.1",
        userAgent: "NodeTest",
      }
    );

    assert.ok(loginResult.accessToken);
    assert.ok(loginResult.refreshToken);
    assert.equal(loginResult.user.email, testEmail);
    assert.equal(loginResult.user.role, "admin");
  });
});

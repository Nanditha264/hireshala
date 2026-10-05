import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";
process.env.SMTP_HOST = "";
process.env.SMTP_USER = "";
process.env.SMTP_PASS = "";

const { sendMail, sendOtpEmail, sendWelcomeEmail } = await import("../src/services/email.service.js");

test("sendMail generates an email without SMTP credentials", async () => {
  const result = await sendMail({
    to: "test@example.com",
    subject: "Test email",
    text: "Hello from test",
  });

  assert.equal(typeof result.message, "string");
  assert.match(result.message, /Test email/);
});

test("OTP and welcome email helpers are available", () => {
  assert.equal(typeof sendOtpEmail, "function");
  assert.equal(typeof sendWelcomeEmail, "function");
});





// import {  sendWelcomeEmail } from "../services/email.service.js";

// const testEmail = async () => {
//   try {
//     const response = await sendWelcomeEmail(
//       "test@gmail.com",
//       " Abhi Brother"
//     );

     

//     console.log("EMAIL SENT SUCCESSFULLY");
//     console.log(response);

//   } catch (error) {
//     console.log("EMAIL FAILED");
//     console.log(error.message);
//   }
// };

// testEmail();
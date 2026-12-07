import nodemailer from "nodemailer";
import env from "./env.config.js";
import logger from "./logger.config.js";
import dns from "node:dns";

dns.setDefaultResultOrder("ipv4first");

console.log("MAILER STATUS:", {
  host: env.SMTP_HOST,
  user: env.SMTP_USER,
  pass: env.SMTP_PASS ? "Present" : "Missing",
  from: env.MAIL_FROM_ADDRESS,
  configured: env.IS_MAILER_CONFIGURED,
});

const transporter = env.IS_MAILER_CONFIGURED
  ? nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: env.SMTP_PORT,
      secure: env.SMTP_SECURE,
      requireTLS: true,
      family: 4,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASS,
      },
    })
  : nodemailer.createTransport({ jsonTransport: true });

if (!env.IS_MAILER_CONFIGURED) {
  logger.warn("Mailer is not configured. Emails will be logged instead of sent.");
}
 transporter.verify((error, success) => {
  if (error) {
    console.log("SMTP CONNECTION ERROR:", error);
  } else {
    console.log("SMTP SERVER READY");
  }
});

export const mailFrom = `"${env.MAIL_FROM_NAME}" <${env.MAIL_FROM_ADDRESS || "no-reply@localhost"}>`;
export const isMailerConfigured = env.IS_MAILER_CONFIGURED;
export default transporter;


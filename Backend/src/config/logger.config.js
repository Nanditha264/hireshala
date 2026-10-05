import winston from "winston";

const { combine, timestamp, printf, colorize, errors } = winston.format;

/* ===========================
   Log Format
=========================== */

const logFormat = printf(({ level, message, timestamp, stack }) => {
  return `${timestamp} [${level}] : ${stack || message}`;
});

/* ===========================
   Create Logger
=========================== */

const logger = winston.createLogger({
  level: "info",

  format: combine(
    timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),
    errors({ stack: true }),
    logFormat
  ),

  transports: [
    // Store all logs
    new winston.transports.File({
      filename: "src/logs/combined.log",
    }),

    // Store only error logs
    new winston.transports.File({
      filename: "src/logs/error.log",
      level: "error",
    }),
  ],
});

/* ===========================
   Console Logging
=========================== */

if (process.env.NODE_ENV !== "production") {
  logger.add(
    new winston.transports.Console({
      format: combine(
        colorize(),
        timestamp({
          format: "YYYY-MM-DD HH:mm:ss",
        }),
        logFormat
      ),
    })
  );
}

/* ===========================
   Export Logger
=========================== */

export default logger;
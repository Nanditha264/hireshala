/**
 * Global Error Handler Middleware
 * Converts errors to consistent API response format
 * Includes error codes for frontend error handling
 */
const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    code: err.code || "INTERNAL_SERVER_ERROR",
    message: err.message || "Internal Server Error",
    errors: err.errors || [],
  });
};

export default errorHandler;
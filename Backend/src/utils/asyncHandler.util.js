// TODO: Implement
/**
 * ------------------------------------------------------------------
 * Async Handler Utility
 * ------------------------------------------------------------------
 * Wraps async controller functions and forwards any errors
 * to Express global error middleware.
 *
 * Usage:
 * router.post("/login", asyncHandler(loginController));
 * ------------------------------------------------------------------
 */

const asyncHandler = (handler) => {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};

export default asyncHandler;
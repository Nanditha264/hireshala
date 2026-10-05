import test from "node:test";
import assert from "node:assert/strict";

process.env.SKIP_DB_CONNECTION = "true";
process.env.JWT_SECRET = "test-secret";

const { createNotificationServices } = await import("../src/modules/notification/services/notification.service.js");

const createRepository = (overrides = {}) => ({
  createNotification: async (notificationData) => ({ _id: "notification-id", ...notificationData }),
  findNotificationsByRecipient: async () => [],
  countNotificationsByRecipient: async () => 0,
  findNotificationById: async () => null,
  markAsRead: async () => null,
  markAllAsRead: async () => ({ modifiedCount: 0 }),
  getUnreadCount: async () => 0,
  ...overrides,
});

const silentLogger = {
  info: () => {},
  error: () => {},
};

test("notification service returns notifications with pagination metadata", async () => {
  const calls = [];
  const repository = createRepository({
    findNotificationsByRecipient: async (recipient, filters) => {
      calls.push(["find", recipient, filters]);
      return [{ _id: "n1", title: "Interview scheduled" }];
    },
    countNotificationsByRecipient: async (recipient, filters) => {
      calls.push(["count", recipient, filters]);
      return 21;
    },
  });
  const service = createNotificationServices({ repository, serviceLogger: silentLogger });

  const result = await service.getMyNotifications(
    { _id: "user-1" },
    { page: 2, limit: 10, isRead: false }
  );

  assert.deepEqual(result, {
    notifications: [{ _id: "n1", title: "Interview scheduled" }],
    pagination: {
      page: 2,
      limit: 10,
      total: 21,
      totalPages: 3,
    },
  });
  assert.deepEqual(calls, [
    ["find", "user-1", { page: 2, limit: 10, isRead: false }],
    ["count", "user-1", { page: 2, limit: 10, isRead: false }],
  ]);
});

test("notification service rejects unauthenticated notification list access", async () => {
  const service = createNotificationServices({
    repository: createRepository(),
    serviceLogger: silentLogger,
  });

  await assert.rejects(
    () => service.getMyNotifications(null),
    (error) => error.statusCode === 401 && error.message === "Unauthorized access."
  );
});

test("notification service returns unread count", async () => {
  const service = createNotificationServices({
    repository: createRepository({
      getUnreadCount: async (recipient) => {
        assert.equal(recipient, "user-1");
        return 4;
      },
    }),
    serviceLogger: silentLogger,
  });

  assert.equal(await service.getUnreadCount({ id: "user-1" }), 4);
});

test("notification service blocks marking another user's notification as read", async () => {
  const service = createNotificationServices({
    repository: createRepository({
      findNotificationById: async () => ({
        _id: "notification-id",
        recipient: { toString: () => "user-2" },
        isRead: false,
      }),
    }),
    serviceLogger: silentLogger,
  });

  await assert.rejects(
    () => service.markAsRead({ _id: "user-1" }, "notification-id"),
    (error) => error.statusCode === 403
  );
});

test("notification service marks unread notification as read", async () => {
  let markAsReadCalled = false;
  const service = createNotificationServices({
    repository: createRepository({
      findNotificationById: async () => ({
        _id: "notification-id",
        recipient: { toString: () => "user-1" },
        isRead: false,
      }),
      markAsRead: async (notificationId, recipient) => {
        markAsReadCalled = true;
        assert.equal(notificationId, "notification-id");
        assert.equal(recipient, "user-1");
        return { _id: notificationId, isRead: true };
      },
    }),
    serviceLogger: silentLogger,
  });

  assert.deepEqual(
    await service.markAsRead({ _id: "user-1" }, "notification-id"),
    { _id: "notification-id", isRead: true }
  );
  assert.equal(markAsReadCalled, true);
});

test("notification service marks all notifications as read", async () => {
  const service = createNotificationServices({
    repository: createRepository({
      markAllAsRead: async (recipient) => {
        assert.equal(recipient, "user-1");
        return { modifiedCount: 5 };
      },
    }),
    serviceLogger: silentLogger,
  });

  assert.deepEqual(await service.markAllAsRead({ _id: "user-1" }), {
    modifiedCount: 5,
  });
});

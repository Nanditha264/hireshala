import { EventEmitter } from "node:events";

export const notificationEventEmitter = new EventEmitter();

export const NOTIFICATION_EVENTS = Object.freeze({
  CREATED: "notification.created",
});

export const emitNotificationCreated = (notification) => {
  notificationEventEmitter.emit(
    NOTIFICATION_EVENTS.CREATED,
    notification
  );
};

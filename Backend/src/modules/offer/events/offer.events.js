import { EventEmitter } from "node:events";

export const offerEventEmitter = new EventEmitter();

// Defines all offer-related event names used across the application.
export const OFFER_EVENTS = Object.freeze({
  CREATED: "offer.created",
  SENT: "offer.sent",
  STATUS_UPDATED: "offer.status_updated",
  REMINDER_SENT: "offer.reminder_sent",
});


// Emits an offer event with the provided data.
export const emitOfferEvent = (eventName, payload) => {
  offerEventEmitter.emit(eventName, payload);
};

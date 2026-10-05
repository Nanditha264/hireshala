import { EventEmitter } from "node:events";

export const jobEventEmitter = new EventEmitter();

export const JOB_EVENTS = Object.freeze({
  VIEWED: "job.viewed",
});

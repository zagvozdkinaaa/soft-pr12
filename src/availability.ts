import type { Room, Decision } from "./types";
import { calculateAvailability } from "./booking.js";
import { validateAvailabilityInput } from "./inputValidation";

export interface CheckInput {
  room: Room;
  startTime: string;
  duration: string;
  currentTime: number;
}

export function checkAvailability({ room, startTime, duration, currentTime }: CheckInput): Decision {
  const input = validateAvailabilityInput({ startTime, duration, currentTime });
  if (!input.valid) return input.decision;

  return calculateAvailability({
    room,
    start: input.start,
    end: input.end,
  });
}

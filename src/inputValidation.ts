import type { Decision } from "./types";
import {
  labelToMinutes,
  MAX_BOOKING_MINUTES,
  MINUTES_PER_DAY,
  minutesToLabel,
} from "./timeUtils";

export type ValidatedAvailabilityInput =
  | { valid: true; start: number; end: number; duration: number }
  | { valid: false; decision: Decision };

function invalidInput(message: string): ValidatedAvailabilityInput {
  return {
    valid: false,
    decision: { available: false, reasonCode: "INVALID_INPUT", message },
  };
}

function invalidDuration(message: string): ValidatedAvailabilityInput {
  return {
    valid: false,
    decision: { available: false, reasonCode: "DURATION_INVALID", message },
  };
}

export function validateAvailabilityInput(input: {
  startTime: string;
  duration: string;
  currentTime: number;
}): ValidatedAvailabilityInput {
  const start = labelToMinutes(input.startTime);
  if (start === null) {
    return invalidInput("Enter a valid start time in HH:MM format (00:00–23:59).");
  }
  if (!Number.isInteger(input.currentTime) || input.currentTime < 0 || input.currentTime >= MINUTES_PER_DAY) {
    return invalidInput("The current-time reference must be a valid time of day.");
  }
  if (start <= input.currentTime) {
    return {
      valid: false,
      decision: {
        available: false,
        reasonCode: "START_NOT_FUTURE",
        message: `Start time must be after the current time (${minutesToLabel(input.currentTime)}).`,
      },
    };
  }

  if (!/^\d+$/.test(input.duration)) {
    return invalidDuration("Enter a whole-number duration greater than 0 and at most 120 minutes.");
  }
  const duration = Number(input.duration);
  if (duration <= 0) {
    return invalidDuration(`Duration must be greater than 0 and at most ${MAX_BOOKING_MINUTES} minutes.`);
  }
  if (duration > MAX_BOOKING_MINUTES) {
    return invalidDuration(
      `Duration cannot exceed ${MAX_BOOKING_MINUTES} minutes; requested duration is ${duration} minutes.`
    );
  }

  const end = start + duration;
  if (end > MINUTES_PER_DAY) {
    return invalidInput("The requested interval must end by 24:00 on the same day.");
  }

  return { valid: true, start, end, duration };
}

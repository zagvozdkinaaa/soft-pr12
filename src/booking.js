import { formatInterval } from "./timeUtils";

/**
 * Deterministic room-rule calculation. Input time and duration validation
 * belongs to inputValidation.ts; this function checks only room state and bookings.
 * @returns {import("./types").Decision}
 */
export function calculateAvailability({ start, end, room }) {
  if (room.blocked) {
    return {
      available: false,
      reasonCode: "ROOM_BLOCKED",
      message: `Unavailable — ${room.name} is blocked and cannot be booked.`,
    };
  }

  const conflict = room.bookings.find((booking) => start < booking.end && end > booking.start);
  if (conflict) {
    return {
      available: false,
      reasonCode: "BOOKING_OVERLAP",
      message: `Unavailable — overlaps existing booking (${formatInterval(conflict.start, conflict.end)}${conflict.purpose ? `, ${conflict.purpose}` : ""}).`,
    };
  }

  return {
    available: true,
    reasonCode: "AVAILABLE",
    message: `Available — ${formatInterval(start, end)} (${end - start} min) is free.`,
  };
}

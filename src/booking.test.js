import { describe, expect, it } from "vitest";
import { checkAvailability } from "@/availability";
import { validateAvailabilityInput } from "@/inputValidation";
import { sampleRooms } from "@/sampleData";

const room = sampleRooms[0];
const currentTime = 600;

function check(startTime, duration, roomOverride = room) {
  return checkAvailability({ room: roomOverride, startTime, duration, currentTime });
}

describe("shared specification scenarios T1–T8", () => {
  it("T1 allows a request ending exactly when a fixed booking begins", () => {
    expect(check("10:01", "59")).toEqual({
      available: true,
      reasonCode: "AVAILABLE",
      message: "Available — 10:01–11:00 (59 min) is free.",
    });
  });

  it("T2 rejects an interval overlapping a fixed booking", () => {
    const result = check("11:30", "30");

    expect(result.available).toBe(false);
    expect(result.reasonCode).toBe("BOOKING_OVERLAP");
    expect(result.message).toContain("11:00–12:00");
  });

  it("T3 rejects a free interval when the room is blocked", () => {
    const result = check("12:00", "30", { ...room, blocked: true });

    expect(result.available).toBe(false);
    expect(result.reasonCode).toBe("ROOM_BLOCKED");
    expect(result.message).toContain("blocked");
  });

  it("T4 rejects a start equal to the current time", () => {
    const result = check("10:00", "30");

    expect(result.available).toBe(false);
    expect(result.reasonCode).toBe("START_NOT_FUTURE");
    expect(result.message).toContain("10:00");
  });

  it("T5 rejects a zero-minute duration", () => {
    const result = check("12:00", "0");

    expect(result.available).toBe(false);
    expect(result.reasonCode).toBe("DURATION_INVALID");
    expect(result.message).toContain("greater than 0");
  });

  it("T6 accepts the maximum 120-minute duration ending at a booking boundary", () => {
    expect(check("12:00", "120")).toMatchObject({
      available: true,
      reasonCode: "AVAILABLE",
    });
  });

  it("T7 rejects a duration over the 120-minute maximum", () => {
    const snapshot = structuredClone(room.bookings);
    const result = check("15:00", "121");

    expect(result.available).toBe(false);
    expect(result.reasonCode).toBe("DURATION_INVALID");
    expect(result.message).toBe(
      "Duration cannot exceed 120 minutes; requested duration is 121 minutes."
    );
    expect(room.bookings).toEqual(snapshot);
  });

  it("T8 leaves fixed bookings unchanged across available and overlapping checks", () => {
    const snapshot = structuredClone(room.bookings);

    expect(check("12:00", "30").available).toBe(true);
    expect(check("11:30", "30").available).toBe(false);
    expect(room.bookings).toEqual(snapshot);
  });
});

describe("input validation boundaries", () => {
  it("requires a valid HH:MM start time", () => {
    expect(
      validateAvailabilityInput({ startTime: "9:00", duration: "30", currentTime })
    ).toMatchObject({ valid: false, decision: { reasonCode: "INVALID_INPUT" } });
  });

  it("rejects fractional duration and intervals extending beyond the day", () => {
    expect(
      validateAvailabilityInput({ startTime: "12:00", duration: "1.5", currentTime })
    ).toMatchObject({ valid: false, decision: { reasonCode: "DURATION_INVALID" } });
    expect(
      validateAvailabilityInput({ startTime: "23:00", duration: "120", currentTime })
    ).toMatchObject({ valid: false, decision: { reasonCode: "INVALID_INPUT" } });
  });
});

export interface Booking {
  id: string;
  start: number; // minutes from midnight (0–1440)
  end: number; // exclusive endpoint
  purpose: string;
}

export interface Room {
  id: string;
  name: string;
  building: string;
  capacity: number;
  blocked: boolean;
  bookings: Booking[];
}

export type ReasonCode =
  | "AVAILABLE"
  | "START_NOT_FUTURE"
  | "DURATION_INVALID"
  | "BOOKING_OVERLAP"
  | "ROOM_BLOCKED"
  | "INVALID_INPUT";

export interface Decision {
  available: boolean;
  reasonCode: ReasonCode;
  message: string;
}

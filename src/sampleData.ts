import type { Room } from "./types";

/**
 * Fictional sample data only.
 * Times are stored as minutes-from-midnight (0–1440).
 */
export const sampleRooms: Room[] = [
  {
    id: "r1",
    name: "Room Aurora",
    building: "Engineering Block A",
    capacity: 30,
    blocked: false,
    bookings: [
      { id: "b1", start: 540, end: 600, purpose: "Intro to Circuits" },
      { id: "b2", start: 660, end: 720, purpose: "Lab Safety Briefing" },
      { id: "b3", start: 840, end: 900, purpose: "Faculty Meeting" },
    ],
  },
];

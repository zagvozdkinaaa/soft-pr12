import { useState } from "react";
import { AlertCircle, Building2, Clock, Search } from "lucide-react";
import { checkAvailability } from "@/availability";
import { sampleRooms } from "@/sampleData";
import { labelToMinutes, minutesToLabel } from "@/timeUtils";
import { validateAvailabilityInput } from "@/inputValidation";
import type { Decision } from "@/types";
import { ResultPanel } from "@/components/ResultPanel";
import { Timeline } from "@/components/Timeline";

const DEFAULT_CURRENT_TIME = 600;
const room = sampleRooms[0];

export default function App() {
  const [currentTime, setCurrentTime] = useState(DEFAULT_CURRENT_TIME);
  const [startTime, setStartTime] = useState("10:01");
  const [duration, setDuration] = useState("59");
  const [decision, setDecision] = useState<Decision | null>(null);

  const validatedInput = validateAvailabilityInput({ startTime, duration, currentTime });

  function handleCheck() {
    setDecision(checkAvailability({ room, startTime, duration, currentTime }));
  }

  function handleReset() {
    setDecision(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-slate-700 shadow-sm">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight text-slate-800">
              Smart Campus Room Availability
            </h1>
            <p className="text-xs text-slate-500">
              Check whether a room is free for your requested time slot.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-3">
            <section
              aria-labelledby="room-heading"
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <h2 id="room-heading" className="text-sm font-semibold text-slate-700">
                Room
              </h2>
              <h3 className="mt-2 font-semibold text-slate-800">{room.name}</h3>
              <p className="text-sm text-slate-500">{room.building} · Open</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Fixed bookings: 09:00–10:00, 11:00–12:00, 14:00–15:00.
              </p>
            </section>

            <section
              aria-labelledby="current-time-heading"
              className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:gap-4"
            >
              <div id="current-time-heading" className="flex shrink-0 items-center gap-2 text-sm font-medium text-slate-700">
                <Clock className="h-4 w-4 text-blue-600" />
                Current time reference
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  aria-label="Current time reference"
                  type="time"
                  value={minutesToLabel(currentTime)}
                  onChange={(event) => {
                    const value = labelToMinutes(event.target.value);
                    if (value !== null) {
                      setCurrentTime(value);
                      setDecision(null);
                    }
                  }}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <input
                  aria-label="Adjust current time reference"
                  type="range"
                  min={0}
                  max={1439}
                  value={currentTime}
                  onChange={(event) => {
                    setCurrentTime(Number(event.target.value));
                    setDecision(null);
                  }}
                  className="w-full min-w-[120px] flex-1 cursor-pointer accent-blue-600"
                />
                <span className="text-xs tabular-nums text-slate-400">
                  {minutesToLabel(currentTime)}
                </span>
              </div>
            </section>

            <section aria-labelledby="request-heading">
              <h2 id="request-heading" className="mb-3 text-sm font-semibold text-slate-700">
                Requested time
              </h2>
              <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="start-time"
                      className="mb-1.5 block text-xs font-medium text-slate-600"
                    >
                      Start time
                    </label>
                    <input
                      id="start-time"
                      type="time"
                      value={startTime}
                      onChange={(event) => {
                        setStartTime(event.target.value);
                        setDecision(null);
                      }}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="duration"
                      className="mb-1.5 block text-xs font-medium text-slate-600"
                    >
                      Duration (minutes)
                    </label>
                    <input
                      id="duration"
                      type="number"
                      step="1"
                      value={duration}
                      onChange={(event) => {
                        setDuration(event.target.value);
                        setDecision(null);
                      }}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <p className="mt-1.5 text-xs text-slate-400">
                      Enter a whole number greater than 0 and at most 120.
                    </p>
                  </div>
                </div>

                {validatedInput.valid && (
                  <p className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    Requested interval: {minutesToLabel(validatedInput.start)}–
                    {minutesToLabel(validatedInput.end)} ({validatedInput.duration} min)
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleCheck}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 active:scale-[0.98]"
                  >
                    <Search className="h-4 w-4" />
                    Check availability
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <Timeline
              room={room}
              candidateStart={validatedInput.valid ? validatedInput.start : null}
              candidateEnd={validatedInput.valid ? validatedInput.end : null}
              currentTime={currentTime}
            />
            <ResultPanel decision={decision} />
            <section className="rounded-xl border border-slate-200 bg-white/60 p-4">
              <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Acceptance criteria
              </h2>
              <ul className="space-y-1.5 text-xs text-slate-500">
                <li>AC1: Start time must be in the future.</li>
                <li>AC2: Duration must be greater than zero and at most 120 minutes.</li>
                <li>AC3: Overlapping bookings are unavailable.</li>
                <li>AC4: Blocked room is unavailable.</li>
                <li>AC5: Display a clear decision without changing existing bookings.</li>
                <li>AC6: Invalid input receives understandable feedback.</li>
              </ul>
            </section>
          </div>
        </div>

        <footer className="mt-10 text-center text-xs text-slate-400">
          Fictional sample data — interactive prototype; no real bookings are made.
        </footer>
      </main>
    </div>
  );
}

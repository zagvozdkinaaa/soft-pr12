import {
  minutesToLabel,
  formatInterval,
  minutesToPercent,
  intervalPercentWidth,
} from "@/timeUtils";
import type { Room } from "@/types";

interface TimelineProps {
  room: Room;
  candidateStart: number | null;
  candidateEnd: number | null;
  currentTime: number;
}

const DAY_START = 7 * 60; // 07:00 — visible window start
const DAY_END = 21 * 60; // 21:00 — visible window end

export function Timeline({ room, candidateStart, candidateEnd, currentTime }: TimelineProps) {
  const hours: number[] = [];
  for (let h = DAY_START; h <= DAY_END; h += 120) hours.push(h);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-slate-700">
          {room.name} — today's schedule
        </h4>
        <span className="text-[11px] text-slate-400">07:00 – 21:00 view</span>
      </div>

      {/* Track */}
      <div className="relative h-14 rounded-lg bg-slate-100 overflow-hidden">
        {/* Hour gridlines */}
        {hours.map((h) => (
          <div
            key={h}
            className="absolute top-0 bottom-0 border-l border-slate-200"
            style={{ left: `${minutesToPercent(h, DAY_START, DAY_END)}%` }}
          >
            <span className="absolute -top-0.5 -translate-x-1/2 text-[9px] text-slate-400 whitespace-nowrap">
              {minutesToLabel(h)}
            </span>
          </div>
        ))}

        {/* Existing bookings */}
        {room.bookings.map((b) => (
          <div
            key={b.id}
            className="absolute top-5 bottom-1 rounded-md bg-slate-400/80 flex items-center justify-center overflow-hidden"
            style={{
              left: `${minutesToPercent(b.start, DAY_START, DAY_END)}%`,
              width: `${intervalPercentWidth(b.start, b.end, DAY_START, DAY_END)}%`,
            }}
            title={`${formatInterval(b.start, b.end)}: ${b.purpose}`}
          >
            <span className="text-[9px] text-white font-medium px-1 truncate">
              {b.purpose}
            </span>
          </div>
        ))}

        {/* Blocked overlay */}
        {room.blocked && (
          <div className="absolute inset-0 bg-red-100/60 flex items-center justify-center">
            <span className="text-xs font-semibold text-red-600">Room blocked</span>
          </div>
        )}

        {/* Current time marker */}
        {currentTime >= DAY_START && currentTime <= DAY_END && (
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-amber-400"
            style={{ left: `${minutesToPercent(currentTime, DAY_START, DAY_END)}%` }}
          >
            <span className="absolute -top-0.5 -translate-x-1/2 text-[9px] font-medium text-amber-600 whitespace-nowrap">
              now
            </span>
          </div>
        )}

        {/* Candidate interval */}
        {candidateStart !== null && candidateEnd !== null && !room.blocked && (
          <div
            className="absolute top-5 bottom-1 rounded-md border-2 border-dashed border-emerald-500 bg-emerald-200/50 flex items-center justify-center"
            style={{
              left: `${minutesToPercent(candidateStart, DAY_START, DAY_END)}%`,
              width: `${intervalPercentWidth(candidateStart, candidateEnd, DAY_START, DAY_END)}%`,
            }}
          >
            <span className="text-[9px] text-emerald-700 font-semibold px-1 truncate">
              {formatInterval(candidateStart, candidateEnd)}
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-slate-400/80" /> Existing booking
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border-2 border-dashed border-emerald-500 bg-emerald-200/50" />
          Your request
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-0.5 bg-amber-400" /> Current time
        </span>
      </div>
    </div>
  );
}

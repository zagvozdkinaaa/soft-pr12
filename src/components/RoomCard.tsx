import type { Room } from "@/types";
import { formatInterval } from "@/timeUtils";
import { Lock, Users, MapPin, Check } from "lucide-react";

interface RoomCardProps {
  room: Room;
  selected: boolean;
  onSelect: () => void;
}

export function RoomCard({ room, selected, onSelect }: RoomCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={room.blocked}
      className={[
        "group relative w-full text-left rounded-xl border p-4 transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-50",
        room.blocked
          ? "border-slate-200 bg-slate-50 opacity-70 cursor-not-allowed"
          : selected
            ? "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400 shadow-sm cursor-pointer"
            : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md cursor-pointer focus:ring-slate-400",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-800 text-base leading-tight truncate">
            {room.name}
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {room.building}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 shrink-0" />
              {room.capacity} seats
            </span>
          </div>
        </div>

        {room.blocked ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-[11px] font-medium text-red-700 shrink-0">
            <Lock className="h-3 w-3" />
            Blocked
          </span>
        ) : selected ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700 shrink-0">
            <Check className="h-3 w-3" />
            Selected
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {room.bookings.length === 0 ? (
          <span className="text-[11px] text-slate-400 italic">No existing bookings</span>
        ) : (
          room.bookings.map((b) => (
            <span
              key={b.id}
              className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600"
            >
              {formatInterval(b.start, b.end)}
            </span>
          ))
        )}
      </div>
    </button>
  );
}

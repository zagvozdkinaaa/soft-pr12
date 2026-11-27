import type { Decision } from "@/types";
import { CheckCircle2, XCircle } from "lucide-react";

interface ResultPanelProps {
  decision: Decision | null;
}

const availableStyles =
  "border-emerald-200 bg-emerald-50 text-emerald-600";
const unavailableStyles =
  "border-red-200 bg-red-50 text-red-600";

export function ResultPanel({ decision }: ResultPanelProps) {
  if (!decision) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-6 text-center">
        <p className="text-sm text-slate-400">
          Select a room and enter a time interval to check availability.
        </p>
      </div>
    );
  }

  const isAvailable = decision.available;
  const colorClass = isAvailable ? availableStyles : unavailableStyles;
  const bodyColor = isAvailable ? "text-emerald-700" : "text-red-700";
  const Icon = isAvailable ? CheckCircle2 : XCircle;
  const title = isAvailable ? "Available" : "Unavailable";
  return (
    <div
      className={`rounded-xl border p-5 animate-in fade-in duration-300 ${colorClass}`}
    >
      <div className="flex items-start gap-3">
        <Icon className="h-6 w-6 shrink-0 mt-0.5" />
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${colorClass}`}
            >
              {title}
            </span>
          </div>
          <p className={`mt-2 text-sm leading-relaxed ${bodyColor}`}>{decision.message}</p>
        </div>
      </div>
    </div>
  );
}

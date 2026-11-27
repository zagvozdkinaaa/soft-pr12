import { Sparkles, Loader2, AlertCircle } from "lucide-react";

export type ExplanationState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; explanation: string }
  | { status: "error"; message: string };

interface ExplanationPanelProps {
  state: ExplanationState;
  onExplain: () => void;
  onDismiss: () => void;
}

export function ExplanationPanel({ state, onExplain, onDismiss }: ExplanationPanelProps) {
  if (state.status === "idle") {
    return (
      <button
        type="button"
        onClick={onExplain}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-colors hover:border-amber-300 hover:bg-amber-50/40 hover:text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-400 active:scale-[0.98]"
      >
        <Sparkles className="h-4 w-4 text-amber-500" />
        Explain availability
      </button>
    );
  }

  if (state.status === "loading") {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4">
        <div className="flex items-center gap-2 text-amber-700">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="text-sm font-medium">Generating explanation…</span>
        </div>
      </div>
    );
  }

  const isError = state.status === "error";
  const content = isError ? (state as { status: "error"; message: string }).message : (state as { status: "ready"; explanation: string }).explanation;

  return (
    <div
      className={[
        "rounded-xl border p-4",
        isError ? "border-red-200 bg-red-50/60" : "border-amber-200 bg-amber-50/40",
      ].join(" ")}
    >
      <div className="flex items-start gap-2.5">
        {isError ? (
          <AlertCircle className="h-4 w-4 shrink-0 text-red-500 mt-0.5" />
        ) : (
          <Sparkles className="h-4 w-4 shrink-0 text-amber-500 mt-0.5" />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400 mb-1">
            AI explanation · optional &amp; not authoritative
          </p>
          <p className={`text-sm leading-relaxed ${isError ? "text-red-700" : "text-slate-600"}`}>
            {content}
          </p>
          <div className="mt-2.5">
            <button
              type="button"
              onClick={onDismiss}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-slate-600"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

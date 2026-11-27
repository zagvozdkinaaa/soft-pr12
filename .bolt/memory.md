# Project memory

## Product intent & audience

- Smart Campus Room Availability Checker: students check whether campus rooms can be booked for a given time range.
- Optional "Explain availability" feature adds a mock LLM adapter that rephrases the deterministic result in student-friendly terms (≤2 sentences).
- Audience is students; explanations must be plain-language and non-authoritative.

## Brand personality & voice

- Practical, campus-oriented, student-friendly tone.
- Explanations are concise (≤2 sentences), factual, never invent booking details.

## Visual design & UX direction

- Confirmed availability status uses green/red semantics in `ResultPanel`.
- Optional AI explanation is visually distinct: amber/sparkle styling in `ExplanationPanel`, labeled "AI explanation · optional & not authoritative".
- ExplanationPanel states: idle (button), loading (spinner), ready (text), error (red message).
- Panel renders only after a check has run; reset clears explanation state.
- Uses Tailwind classes, Lucide React icons, `@/` path alias for imports.

## Decisions, constraints & rationale

- Deterministic `checkAvailability` / `canBook` is the single source of truth; explanation feature must never override or mutate booking data or logic.
- Mock LLM adapter (`src/mockLlm.ts`) takes structured context (`roomLabel`, `start`, `end`, `isAvailable`, `reasonCode`) and returns `{ explanation: string }`.
- Input validation: reject null, empty labels, non-finite/out-of-range times, bad reason codes, overly long labels.
- Output validation: enforce shape, non-empty, length ≤240, no markup delimiters.
- Graceful failure: simulated timeout/failure resolves to a safe deterministic `FALLBACK_EXPLANATION`; no data mutation.
- Client-side must stay free of API secrets, login, DB connections, or real personal data.
- Reason codes observed: `available`, `overlap`, `blocked`, `too-long`, `past-start`.
- Existing tests must remain intact; new tests added alongside (currently 46 total: 25 booking + 21 mock LLM).
- Pre-existing lint errors in `ResultPanel.tsx` and `RoomCard.tsx` are known and untouched.

## Open questions & assumptions

- No real LLM integration is expected; adapter remains a mock.
- Timeout value (`EXPLAIN_TIMEOUT_MS`) is configurable but no specific SLA mandated.
- Existing lint errors are acceptable to leave as-is unless explicitly requested.
# Smart Campus — Room Availability Checker

A web app for checking meeting room availability across a fictional campus. Built with React, TypeScript, and Tailwind CSS. It runs entirely in the browser with fictional sample data — no backend, no login, and no database.

## Features

- **Availability checking** — pick a room and a time slot and see instantly whether it can be booked, with a visual timeline of the day's schedule.
- **Time validations** — bookings must start after the current time, have a positive duration, end within the same day, and last at most 120 minutes.
- **Duplicate and overlap checks** — requests that overlap an existing booking are rejected, while bookings that only touch at the endpoints are allowed.
- **Blocked rooms** — rooms marked as blocked reject every booking request.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)

### Installation

```bash
npm install
```

### Development

Start the dev server:

```bash
npm run dev
```

The app is available at the URL printed in the terminal (typically `http://localhost:5173`).

## Available Scripts

| Command             | Description                                       |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Start the Vite development server with HMR        |
| `npm run build`     | Build the app for production into `dist/`         |
| `npm run preview`   | Preview the production build locally              |
| `npm run lint`      | Lint the codebase with ESLint                     |
| `npm run typecheck` | Type-check the project with TypeScript            |
| `npm test`          | Run the test suite once with Vitest               |
| `npx vitest`        | Run the test suite in watch mode                  |

## Testing

The booking rules are covered by unit tests in `src/booking.test.js`, including regression tests for past-time requests, reversed intervals, the 120-minute limit, blocked rooms, overlapping bookings, endpoint-touching bookings, and fixture immutability.

```bash
npm test
```

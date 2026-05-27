# Elevator Simulation

A React port of a vanilla JavaScript elevator simulation. Two elevators serve an 8-floor building, dispatched by a SCAN-style algorithm with smooth animation, sound feedback, and full request-queue logic.

## Features

- **8 floors** (Ground through 7th) with two independently operating elevator shafts
- **Hall call buttons** (↑ / ↓) on each floor and **panel buttons** (G–7) inside each elevator car
- **SCAN-style dispatch** — elevators pick up passengers along the way before reversing direction
- **Smart assignment** — new calls are routed to the closest idle elevator, an elevator already handling that direction, or one passing the floor en route
- **Mid-flight rerouting** — destinations update smoothly while an elevator is already moving, using cubic easing for velocity-continuous interrupts
- **Button state feedback** — buttons turn orange when a request is pending and green when the elevator arrives
- **Arrival sound** plays when an elevator reaches a requested floor
- Responsive layout that scales from mobile to desktop

## Tech stack

| Layer | Technology |
|---|---|
| UI framework | React 19 |
| Build tool | Vite |
| Styling | Plain CSS (no framework) |
| Animation | `requestAnimationFrame` + CSS `translateY` (bypasses React state for 60 fps smoothness) |
| State | `useReducer` for UI state; module-level queue for simulation state |

## Project structure

```
src/
├── components/
│   ├── Building.jsx        # Renders all floors, owns the simulation hook
│   ├── Floor.jsx           # One floor row (left shaft · controls · right shaft)
│   ├── Shaft.jsx           # One elevator shaft column with floor indicator
│   ├── ElevatorCar.jsx     # The moving car and its panel buttons
│   └── FloorControls.jsx   # Hall up/down call buttons and floor label
└── elevator/
    ├── config.js               # Floor definitions and elevator IDs
    ├── Elevator.js             # Elevator class — animation engine, queue, state machine
    ├── requestQueue.js         # Shared pending-request list
    ├── requestProcessor.js     # Dispatch algorithm (SCAN logic, direction locking)
    └── useElevatorSimulation.js  # React hook — bridges simulation state to React renders
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Available scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

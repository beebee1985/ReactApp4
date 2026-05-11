# ReactApp4 – Tech Tools Voting App

A reusable voting widget built with React 18 and TypeScript as part of the MWD4C (React Development) course — Assignment 4.

## Features

- Vote and unvote on tech tools across three categories: **Editors**, **Frameworks**, and **Languages**
- Live leaderboard with vote counts and progress bars
- Reset all votes at once
- Fully responsive layout

## Tech Stack

| Concern | Tool |
|---|---|
| UI | React 18 + TypeScript |
| Bundler | Vite |
| State management | Context API + `useReducer` |
| Testing | Vitest + React Testing Library |

## Project Structure

```
src/
├── types/
│   └── index.ts              # Shared TypeScript types
├── context/
│   ├── VoteContext.tsx        # Global state (Context + useReducer)
│   └── VoteContext.test.ts   # Reducer unit tests
├── components/
│   ├── VoteItem.tsx           # Reusable vote card component
│   ├── VoteItem.test.tsx
│   ├── VoteList.tsx           # Groups items by category
│   ├── VoteList.test.tsx
│   └── VoteResults.tsx        # Live ranked leaderboard
├── App.tsx
└── main.tsx
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit tests
npm test

# Production build
npm run build
```

## State Management

All voting state lives in `VoteContext` and is shared across components via the React Context API. The `useReducer` hook handles three actions:

- `VOTE` — increments a vote and marks the item as voted
- `UNVOTE` — decrements a vote and clears the voted flag
- `RESET_ALL` — resets every item back to zero

## Testing

16 unit tests across 3 test files:

| File | Tests |
|---|---|
| `VoteContext.test.ts` | Reducer logic (VOTE, UNVOTE, RESET_ALL, edge cases) |
| `VoteItem.test.tsx` | Renders, button states, click handlers |
| `VoteList.test.tsx` | Category grouping, vote interaction end-to-end |

```bash
npm test
```

## Course Info

- **Course:** MWD4C – React Development
- **Assignment:** 4
- **Topics covered:** State management, reusable components, unit testing (Ch. 10–12)

# Frontend Code Challenge — The Harry Potter App

## Overview

You've been given a working Harry Potter character browser app. Your task is to build a new feature, find and fix bugs, and demonstrate senior-level frontend engineering.

**Time:** ~3 hours
**Design Reference:** [Figma](https://www.figma.com/design/oN2ilfPlzWuHYuA2aOBSF3/HP-Code-Challenge?node-id=1-82&p=f&t=WDijY68nvlMKywqw-0)

## Getting Started

1. Fork this repository
2. Install dependencies: `pnpm install`
3. Copy `.env.example` to `.env`
4. Start the dev server: `pnpm dev`
5. Open http://localhost:3001

## The API

This app uses the [Harry Potter API](https://hp-api.onrender.com/). Available endpoints:

| Endpoint | Description |
|----------|-------------|
| `/api/characters` | All characters |
| `/api/characters/house/{house}` | Characters by house |
| `/api/character/{id}` | Single character (returns an array) |
| `/api/spells` | All spells |

## Tasks

### Task 1 — New Feature: Character Battle System

Build a character battle system where two characters can be compared and fight based on derived stats.

The HP API doesn't include combat stats, so you must implement stat calculation functions that derive **5 battle stats** from each character's properties. Each stat ranges from **0 to 100** (capped).

#### Battle Stats

**Magical Power** 🔮 — Raw magical ability
- Wizard: +40 (non-wizard: +10)
- Ancestry: pure-blood +20, half-blood +15, muggleborn +10, other/unknown +5
- Has patronus: +15
- Has wand: +10 (wand length > 10 inches: additional +5)

**Courage** ⚔️ — Bravery and determination
- Base: +30
- House: Gryffindor +30, Hufflepuff +20, Ravenclaw +15, Slytherin +10, no house +5
- Hogwarts Staff: +15 (experience)
- Alive: +10

**Wisdom** 📚 — Knowledge and mastery
- Base: +20
- Hogwarts Staff: +25
- Has patronus: +20 (advanced magic)
- House: Ravenclaw +25, Slytherin +15, Gryffindor +10, Hufflepuff +10, no house +5
- Wand core contains "phoenix": +10

**Cunning** 🐍 — Strategy and resourcefulness
- Base: +20
- House: Slytherin +30, Ravenclaw +15, Gryffindor +10, Hufflepuff +10, no house +5
- Alternate names: +5 per alias (max +25) — more aliases implies more cunning
- Pure-blood ancestry: +10

**Loyalty** 🛡️ — Resilience and steadfastness
- Base: +25
- House: Hufflepuff +30, Gryffindor +20, Ravenclaw +10, Slytherin +10, no house +5
- Alive: +20
- Species: human +10, half-giant +20, werewolf +15, ghost +5, other +10
- Wizard: +10

#### Battle Resolution

- **Total power** = sum of all 5 stats
- Character with the higher total wins
- If tied: compare stats in order (Magical Power → Courage → Wisdom → Cunning → Loyalty) — first stat where one character is higher wins
- If all stats are equal: draw

#### Requirements

- Create a new `/battle` route accessible from the app navigation
- UI to select two characters from the loaded character list
- Display each stat side-by-side with visual comparison
- Show a clear winner/loser/draw result
- Stat calculation must be implemented as **pure functions**
- **Full test coverage is required**: unit tests for every stat calculation function, battle resolution logic, and edge cases (characters with missing data)

### Task 2 — Bug Fixes

There are bugs in the codebase. Find and fix them.

For each bug you find, include a brief comment or commit message explaining the root cause.

## Tech Stack

- React 19 + TypeScript
- TanStack Router (file-based routing)
- TanStack React Query (data fetching)
- Zustand (state management with localStorage persistence)
- Tailwind CSS v4
- Vitest + React Testing Library

## Evaluation Criteria

- Architecture and pattern consistency with the existing codebase
- React Query and data management proficiency
- TanStack Router usage (routes, loaders, search params)
- TypeScript type safety
- Test quality and coverage
- Component design matching the app's visual style
- Bug identification and fix quality
- Code organization and separation of concerns

## How to Submit

Push your work to your fork and send us the link to the repository.

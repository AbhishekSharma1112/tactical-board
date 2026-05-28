# Soccer Tactical Board

An interactive football tactical board built with React, TypeScript, and Canvas. Plan and visualize team formations with draggable player pieces.

![alt text](src/assets/screenshot.jpeg)

## Features

- **Add Teams** — Add home and away teams with preferred color and a preset formation template
- **Draggable Players** — Drag individual player pieces freely across the field
- **Formation Templates** — Choose from common formations (e.g. 4-3-3, 4-4-2) applied per team
- **Save as Image** — Export the current board state as a PNG file
- **Reset Field** — Clear the board and start fresh

## Tech Stack

- React
- TypeScript
- HTML5 Canvas

## Getting Started

### Prerequisites

- Node.js v18+
- npm or yarn

### Installation

```bash
clone Repository
cd tactical-board
npm install
npm run dev
```

## Project Structure

```
src/
  components/
    Board.tsx         # Canvas rendering and drag logic
    Toolbar.tsx       # Action buttons
    PlayerModal.tsx   # Add player modal
    Header.tsx        # Title header
  context/
    PlayerContext.tsx # Global player state
    usePlayer.ts      # Context hook
  hooks/
    usePlayers.ts     # Player state and formation logic
  utils/
    drawField.ts      # Canvas field drawing
    drawPlayer.ts     # Canvas player rendering
    getMousePosition.ts
    hitTestPlayer.ts
  types/
    index.ts          # Player and Side types
  App.tsx
```

## How It Works

### Canvas Rendering

The field and players are drawn on an HTML5 Canvas element. Every state change triggers a full redraw: clear → draw field → draw all players. Player positions are stored as normalized values (0 to 1) relative to canvas dimensions, making them resolution-independent.

### Drag and Drop

Mouse events on the canvas handle drag interactions. A `draggingRef` tracks the active player ID without causing re-renders during drag. On `mousedown`, a hit test checks if the click lands within any player circle. On `mousemove`, the player position updates. On `mouseup`, drag ends.

### Formations

Formations are defined as arrays where each value represents the number of players per line (e.g. `[1, 4, 3, 3]` for a 4-3-3 including goalkeeper). Home team lines run left to right; away team lines are mirrored right to left. Each side occupies its own half of the field.

### Coordinate System

Player positions use normalized coordinates (`x` and `y` between 0 and 1). These are converted to canvas pixels at render time by multiplying against canvas width and height. This keeps positions correct regardless of canvas size.

## Usage

1. Select a formation and color for the home team, then click **Add Home Team**
2. Do the same for the away team
3. Drag players to adjust positioning
4. Click **Save as Image** to export the board as a PNG
5. Click **Reset** to clear the field

## Known Limitations

- Maximum 22 players total on the field
- No touch/mobile drag support currently
- Player numbers are set at the time of adding and cannot be edited after placement

## Planned Improvements

- Draw mode to sketch arrows and movement lines on the field
- Undo/redo support
- Save and load board states locally
- Touch support for mobile devices
- Player name labels alongside numbers

# Rubik's Cube Solver

A JavaScript implementation of a Rubik's Cube solver with object-oriented design and visualization.

## Features

1. **Object-Oriented Cube Representation**: Complete RubiksCube class with proper state management
2. **Manual Rotation Methods**: All 12 basic moves (F, R, U, D, L, B and their inverses)
3. **Cube Generation**: Scrambling functionality to generate solvable puzzles
4. **Solving Algorithm**: Layer-by-layer solving approach
5. **Step-by-Step Visualization**: Shows each solving step with cube state
6. **SVG Visualization**: Clean cube display using the provided getCubeSvg method

## How to Run

1. Open `index.html` in a web browser
2. Click "Scramble Cube" to generate a random puzzle
3. Click "Solve Cube" to see the solving algorithm in action
4. Click "Reset Cube" to return to solved state

## Implementation Details

### RubiksCube Class
- Represents cube state using 6 faces with 9 squares each
- Implements all 12 basic rotations (F, R, U, D, L, B, F', R', U', D', L', B')
- Provides scrambling and state checking functionality

### CubeSolver Class
- Implements a simplified layer-by-layer solving method
- Records each move for step-by-step visualization
- Uses common algorithms like the right-hand algorithm

### Visualization
- Uses the provided getCubeSvg method for cube display
- Shows cube in standard net layout
- Displays solution steps with move notation

## Algorithm Approach

The solver uses a simplified layer-by-layer method:
1. Solve white cross on top
2. Solve white corners
3. Solve middle layer edges
4. Solve yellow cross
5. Orient yellow corners
6. Permute yellow corners
7. Permute yellow edges

Note: This is a simplified implementation focused on demonstrating programming concepts rather than optimal solving efficiency.

## Files Structure

- `index.html` - Main HTML interface
- `rubiksCube.js` - Core cube representation and rotation logic
- `cubeSolver.js` - Solving algorithm implementation
- `cubeVisualization.js` - Cube display and visualization
- `main.js` - Application logic and event handlers
// Global variables
let cube = new RubiksCube();
let solver = new CubeSolver(cube);

// Initialize the application
function init() {
    displayCube(cube.getStateString(), 'cubeDisplay');
}

// Scramble the cube
function scrambleCube() {
    const scrambleMoves = cube.scramble(15);
    solver = new CubeSolver(cube);
    displayCube(cube.getStateString(), 'cubeDisplay');
    
    // Show scramble moves
    const stepsElement = document.getElementById('solutionSteps');
    stepsElement.innerHTML = `<h3>Scramble Moves:</h3><p>${scrambleMoves.join(' ')}</p>`;
}

// Solve the cube
function solveCube() {
    if (cube.isSolved()) {
        const stepsElement = document.getElementById('solutionSteps');
        stepsElement.innerHTML = '<h3>Cube is already solved!</h3>';
        return;
    }

    solver = new CubeSolver(cube);
    const solutionSteps = solver.solve();
    
    displayCube(cube.getStateString(), 'cubeDisplay');
    displaySolutionSteps(solutionSteps, 'solutionSteps');
    
    if (cube.isSolved()) {
        const stepsElement = document.getElementById('solutionSteps');
        stepsElement.innerHTML += '<h3 style="color: green;">✓ Cube Solved Successfully!</h3>';
    } else {
        const stepsElement = document.getElementById('solutionSteps');
        stepsElement.innerHTML += '<h3 style="color: orange;">⚠ Partial solution - algorithm needs refinement</h3>';
    }
}

// Reset cube to solved state
function resetCube() {
    cube = new RubiksCube();
    solver = new CubeSolver(cube);
    displayCube(cube.getStateString(), 'cubeDisplay');
    
    const stepsElement = document.getElementById('solutionSteps');
    stepsElement.innerHTML = '<h3>Cube reset to solved state</h3>';
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);
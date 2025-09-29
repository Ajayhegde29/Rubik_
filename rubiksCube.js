class RubiksCube {
    constructor() {
        // Initialize solved cube: Front, Right, Back, Left, Up, Down
        // Each face has 9 squares (3x3)
        this.faces = {
            F: Array(9).fill('r'), // Front - Red
            R: Array(9).fill('g'), // Right - Green  
            B: Array(9).fill('o'), // Back - Orange
            L: Array(9).fill('b'), // Left - Blue
            U: Array(9).fill('w'), // Up - White
            D: Array(9).fill('y')  // Down - Yellow
        };
    }

    // Get cube state as string for visualization
    getStateString() {
        return this.faces.U.join('') + this.faces.F.join('') + this.faces.R.join('') + 
               this.faces.B.join('') + this.faces.L.join('') + this.faces.D.join('');
    }

    // Clone cube state
    clone() {
        const newCube = new RubiksCube();
        for (let face in this.faces) {
            newCube.faces[face] = [...this.faces[face]];
        }
        return newCube;
    }

    // Check if cube is solved
    isSolved() {
        for (let face in this.faces) {
            const faceColors = this.faces[face];
            if (!faceColors.every(color => color === faceColors[0])) {
                return false;
            }
        }
        return true;
    }

    // Rotate face clockwise
    rotateFaceClockwise(face) {
        const f = this.faces[face];
        const temp = [...f];
        f[0] = temp[6]; f[1] = temp[3]; f[2] = temp[0];
        f[3] = temp[7]; f[4] = temp[4]; f[5] = temp[1];
        f[6] = temp[8]; f[7] = temp[5]; f[8] = temp[2];
    }

    // Rotate face counter-clockwise
    rotateFaceCounterClockwise(face) {
        this.rotateFaceClockwise(face);
        this.rotateFaceClockwise(face);
        this.rotateFaceClockwise(face);
    }

    // Front face rotation
    F() {
        this.rotateFaceClockwise('F');
        const temp = [this.faces.U[6], this.faces.U[7], this.faces.U[8]];
        this.faces.U[6] = this.faces.L[8]; this.faces.U[7] = this.faces.L[5]; this.faces.U[8] = this.faces.L[2];
        this.faces.L[2] = this.faces.D[0]; this.faces.L[5] = this.faces.D[1]; this.faces.L[8] = this.faces.D[2];
        this.faces.D[0] = this.faces.R[6]; this.faces.D[1] = this.faces.R[3]; this.faces.D[2] = this.faces.R[0];
        this.faces.R[0] = temp[0]; this.faces.R[3] = temp[1]; this.faces.R[6] = temp[2];
    }

    // Front face counter-clockwise
    Fi() {
        this.F(); this.F(); this.F();
    }

    // Right face rotation
    R() {
        this.rotateFaceClockwise('R');
        const temp = [this.faces.U[2], this.faces.U[5], this.faces.U[8]];
        this.faces.U[2] = this.faces.F[2]; this.faces.U[5] = this.faces.F[5]; this.faces.U[8] = this.faces.F[8];
        this.faces.F[2] = this.faces.D[2]; this.faces.F[5] = this.faces.D[5]; this.faces.F[8] = this.faces.D[8];
        this.faces.D[2] = this.faces.B[6]; this.faces.D[5] = this.faces.B[3]; this.faces.D[8] = this.faces.B[0];
        this.faces.B[0] = temp[2]; this.faces.B[3] = temp[1]; this.faces.B[6] = temp[0];
    }

    // Right face counter-clockwise
    Ri() {
        this.R(); this.R(); this.R();
    }

    // Up face rotation
    U() {
        this.rotateFaceClockwise('U');
        const temp = [this.faces.F[0], this.faces.F[1], this.faces.F[2]];
        this.faces.F[0] = this.faces.R[0]; this.faces.F[1] = this.faces.R[1]; this.faces.F[2] = this.faces.R[2];
        this.faces.R[0] = this.faces.B[0]; this.faces.R[1] = this.faces.B[1]; this.faces.R[2] = this.faces.B[2];
        this.faces.B[0] = this.faces.L[0]; this.faces.B[1] = this.faces.L[1]; this.faces.B[2] = this.faces.L[2];
        this.faces.L[0] = temp[0]; this.faces.L[1] = temp[1]; this.faces.L[2] = temp[2];
    }

    // Up face counter-clockwise
    Ui() {
        this.U(); this.U(); this.U();
    }

    // Down face rotation
    D() {
        this.rotateFaceClockwise('D');
        const temp = [this.faces.F[6], this.faces.F[7], this.faces.F[8]];
        this.faces.F[6] = this.faces.L[6]; this.faces.F[7] = this.faces.L[7]; this.faces.F[8] = this.faces.L[8];
        this.faces.L[6] = this.faces.B[6]; this.faces.L[7] = this.faces.B[7]; this.faces.L[8] = this.faces.B[8];
        this.faces.B[6] = this.faces.R[6]; this.faces.B[7] = this.faces.R[7]; this.faces.B[8] = this.faces.R[8];
        this.faces.R[6] = temp[0]; this.faces.R[7] = temp[1]; this.faces.R[8] = temp[2];
    }

    // Down face counter-clockwise
    Di() {
        this.D(); this.D(); this.D();
    }

    // Left face rotation
    L() {
        this.rotateFaceClockwise('L');
        const temp = [this.faces.U[0], this.faces.U[3], this.faces.U[6]];
        this.faces.U[0] = this.faces.B[8]; this.faces.U[3] = this.faces.B[5]; this.faces.U[6] = this.faces.B[2];
        this.faces.B[2] = this.faces.D[6]; this.faces.B[5] = this.faces.D[3]; this.faces.B[8] = this.faces.D[0];
        this.faces.D[0] = this.faces.F[0]; this.faces.D[3] = this.faces.F[3]; this.faces.D[6] = this.faces.F[6];
        this.faces.F[0] = temp[0]; this.faces.F[3] = temp[1]; this.faces.F[6] = temp[2];
    }

    // Left face counter-clockwise
    Li() {
        this.L(); this.L(); this.L();
    }

    // Back face rotation
    B() {
        this.rotateFaceClockwise('B');
        const temp = [this.faces.U[0], this.faces.U[1], this.faces.U[2]];
        this.faces.U[0] = this.faces.R[2]; this.faces.U[1] = this.faces.R[5]; this.faces.U[2] = this.faces.R[8];
        this.faces.R[2] = this.faces.D[8]; this.faces.R[5] = this.faces.D[7]; this.faces.R[8] = this.faces.D[6];
        this.faces.D[6] = this.faces.L[0]; this.faces.D[7] = this.faces.L[3]; this.faces.D[8] = this.faces.L[6];
        this.faces.L[0] = temp[2]; this.faces.L[3] = temp[1]; this.faces.L[6] = temp[0];
    }

    // Back face counter-clockwise
    Bi() {
        this.B(); this.B(); this.B();
    }

    // Execute move by string notation
    move(notation) {
        switch(notation) {
            case 'F': this.F(); break;
            case "F'": this.Fi(); break;
            case 'R': this.R(); break;
            case "R'": this.Ri(); break;
            case 'U': this.U(); break;
            case "U'": this.Ui(); break;
            case 'D': this.D(); break;
            case "D'": this.Di(); break;
            case 'L': this.L(); break;
            case "L'": this.Li(); break;
            case 'B': this.B(); break;
            case "B'": this.Bi(); break;
        }
    }

    // Scramble cube with random moves
    scramble(moves = 20) {
        const moveList = ['F', "F'", 'R', "R'", 'U', "U'", 'D', "D'", 'L', "L'", 'B', "B'"];
        const scrambleMoves = [];
        
        for (let i = 0; i < moves; i++) {
            const randomMove = moveList[Math.floor(Math.random() * moveList.length)];
            this.move(randomMove);
            scrambleMoves.push(randomMove);
        }
        
        return scrambleMoves;
    }
}
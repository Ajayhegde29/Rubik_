// Cube visualization using the provided getCubeSvg method
function getCubeSvg(cubeString) {
    // Color mapping
    const colorMap = {
        'r': '#ff0000', // red
        'g': '#00ff00', // green
        'b': '#0000ff', // blue
        'y': '#ffff00', // yellow
        'o': '#ff8000', // orange
        'w': '#ffffff'  // white
    };

    // Parse cube string (54 characters: U(9) + F(9) + R(9) + B(9) + L(9) + D(9))
    const faces = {
        U: cubeString.slice(0, 9),   // Up
        F: cubeString.slice(9, 18),  // Front
        R: cubeString.slice(18, 27), // Right
        B: cubeString.slice(27, 36), // Back
        L: cubeString.slice(36, 45), // Left
        D: cubeString.slice(45, 54)  // Down
    };

    // Create SVG
    let svg = '<svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">';
    
    // Helper function to draw a 3x3 face
    function drawFace(faceString, offsetX, offsetY) {
        let faceHtml = '';
        for (let i = 0; i < 9; i++) {
            const row = Math.floor(i / 3);
            const col = i % 3;
            const x = offsetX + col * 25;
            const y = offsetY + row * 25;
            const color = colorMap[faceString[i]] || '#cccccc';
            
            faceHtml += `<rect x="${x}" y="${y}" width="23" height="23" 
                        fill="${color}" stroke="#000" stroke-width="1"/>`;
        }
        return faceHtml;
    }

    // Draw cube net layout
    svg += drawFace(faces.U, 100, 25);   // Up face
    svg += drawFace(faces.L, 25, 100);   // Left face
    svg += drawFace(faces.F, 100, 100);  // Front face
    svg += drawFace(faces.R, 175, 100);  // Right face
    svg += drawFace(faces.B, 250, 100);  // Back face
    svg += drawFace(faces.D, 100, 175);  // Down face

    // Add labels
    svg += '<text x="125" y="20" text-anchor="middle" font-family="Arial" font-size="12">U</text>';
    svg += '<text x="50" y="95" text-anchor="middle" font-family="Arial" font-size="12">L</text>';
    svg += '<text x="125" y="95" text-anchor="middle" font-family="Arial" font-size="12">F</text>';
    svg += '<text x="200" y="95" text-anchor="middle" font-family="Arial" font-size="12">R</text>';
    svg += '<text x="275" y="95" text-anchor="middle" font-family="Arial" font-size="12">B</text>';
    svg += '<text x="125" y="270" text-anchor="middle" font-family="Arial" font-size="12">D</text>';

    svg += '</svg>';
    return svg;
}

// Display cube in the HTML element
function displayCube(cubeString, elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = getCubeSvg(cubeString);
    }
}

// Display solution steps
function displaySolutionSteps(steps, elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;

    let html = '<h3>Solution Steps:</h3>';
    
    if (steps.length === 0) {
        html += '<p>Cube is already solved!</p>';
    } else {
        steps.forEach((step, index) => {
            html += `<div class="step">
                <h4>Step ${index + 1}: ${step.move}</h4>
                <div style="margin: 10px 0;">
                    ${getCubeSvg(step.state)}
                </div>
            </div>`;
        });
    }
    
    element.innerHTML = html;
}
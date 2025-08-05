// 📌 JavaScript Concepts Used:

// 1. Math.random() & Math.floor() 
// 2. DOM Manipulation 
// 3. Event Handling 
// 4. Loops

// Step 1: Selecting all required DOM elements
const btn = document.querySelector('#generate-btn'); // Button to trigger color change
const body = document.body; // Body element to change background color
const div = document.querySelector('.color-box'); // The div box whose color also changes
const p = document.querySelector('#color-code'); // Paragraph to display hex color code

// Step 2: Function to generate random hex color and apply it
function colorChanger() {
    const hex = '0123456789abcdef'; // All possible characters for hex code
    let code = '#'; // Starting with '#' for valid hex color

    // Step 3: Loop to generate 6-character hex code
    for (let i = 0; i < 6; i++) {
        code += hex[Math.floor(Math.random() * hex.length)]; // Randomly pick 6 characters
    }

    // Step 4: Apply generated color to body and div, and show code in paragraph
    body.style.background = code;
    div.style.background = code;
    p.textContent = code; // Display the hex code text
}

// Step 5: Add click event to the button to run colorChanger function
btn.addEventListener('click', colorChanger);




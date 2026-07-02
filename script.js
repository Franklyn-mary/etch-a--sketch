const container = document.getElementById('container');
const newGridBtn = document.getElementById('new-grid-btn');

const TOTAL_SIZE = 960; // total width/height of the sketchpad, in px
const MAX_SQUARES_PER_SIDE = 100;

// ---- Build a size x size grid inside #container ----
function createGrid(size) {
  container.innerHTML = ''; // wipe out the previous grid's squares

  const squareSize = TOTAL_SIZE / size; // keeps total grid size constant

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    // Tracks how many times this square has been hovered (0–10)
    square.dataset.level = 0;

    square.addEventListener('mouseover', handleHover);

    container.appendChild(square);
  }
}

// ---- Hover trail: random color on first touch, darkens 10% per pass ----
function handleHover(event) {
  const square = event.target;
  let level = parseInt(square.dataset.level, 10);

  // Only pick a new random color the FIRST time this square is entered.
  // After that, we just keep increasing its opacity to "darken" it.
  if (level === 0) {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
  }

  if (level < 10) {
    level++;
    square.dataset.level = level;
    square.style.opacity = level / 10; // 0.1, 0.2, ... 1.0
  }
}

// ---- "New Grid" button: prompt for a new size, rebuild grid ----
newGridBtn.addEventListener('click', () => {
  const input = prompt(
    `How many squares per side? (max ${MAX_SQUARES_PER_SIDE})`,
    '16'
  );

  if (input === null) return; // user clicked Cancel

  let size = parseInt(input, 10);

  if (isNaN(size) || size < 1) {
    alert('Please enter a valid number greater than 0.');
    return;
  }

  if (size > MAX_SQUARES_PER_SIDE) {
    alert(`${MAX_SQUARES_PER_SIDE} is the max. Using ${MAX_SQUARES_PER_SIDE}.`);
    size = MAX_SQUARES_PER_SIDE;
  }

  createGrid(size);
});

// ---- Build the initial 16x16 grid on page load ----
createGrid(16);
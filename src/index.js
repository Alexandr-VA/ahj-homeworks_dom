import './styles.css';
import goblinImg from './img/goblin.png';

const field = document.getElementById('game-field');
const SIZE = 4;
let cells = [];
let currentCell = null;
let goblin = null;

// Создание игрового поля 4x4
function createField() {
  for (let i = 0; i < SIZE * SIZE; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    field.appendChild(cell);
    cells.push(cell);
  }
}

// Создание персонажа (один раз)
function createGoblin() {
  const img = document.createElement('img');
  img.src = goblinImg;
  img.alt = 'Гном';
  img.className = 'goblin';
  return img;
}

// Поместить гнома в случайную ячейку (не ту же, где он сейчас)
function placeGoblin() {
  if (!goblin) {
    goblin = createGoblin();
  }

  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * cells.length);
  } while (currentCell !== null && newIndex === currentCell.dataset.index);

  const newCell = cells[newIndex];
  newCell.appendChild(goblin); // перемещает существующий узел, если он уже был в другом родителе
  currentCell = newCell;
}

// Инициализация игры
function initGame() {
  createField();
  placeGoblin();

  // Перемещение каждые 1.2 секунды
  setInterval(placeGoblin, 1200);
}

// Запуск после загрузки DOM
document.addEventListener('DOMContentLoaded', initGame);
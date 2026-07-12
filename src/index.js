import './styles.css';
import goblinImg from './img/goblin.png';

const field = document.getElementById('game-field');
const SIZE = 4;
let cells = [];
let currentCell = null;
let goblin = null;
let intervalId = null; // сохраняем идентификатор интервала

function createField() {
  for (let i = 0; i < SIZE * SIZE; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    field.append(cell); // заменили appendChild на append
    cells.push(cell);
  }
}

function createGoblin() {
  const img = document.createElement('img');
  img.src = goblinImg;
  img.alt = 'Гном';
  img.className = 'goblin';
  return img;
}

function placeGoblin() {
  if (!goblin) {
    goblin = createGoblin();
  }

  let newIndex;
  do {
    newIndex = Math.floor(Math.random() * cells.length);
  } while (currentCell !== null && newIndex === currentCell.dataset.index);

  const newCell = cells[newIndex];
  newCell.append(goblin); // автоматически удаляет из предыдущего родителя
  currentCell = newCell;
}

function initGame() {
  createField();
  placeGoblin();

  // Сохраняем идентификатор интервала
  intervalId = setInterval(placeGoblin, 1200);

  // Очищаем интервал при закрытии страницы (для профилактики)
  window.addEventListener('beforeunload', () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  });

}

document.addEventListener('DOMContentLoaded', initGame);

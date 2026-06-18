const state = {
  date: '',
  time: '',
  food: '',
  foodIcon: '',
  activity: '',
  activityIcon: '',
};

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

let naoDodgeCount = 0;

const screens = document.querySelectorAll('.screen');
const btnSim = document.getElementById('btn-sim');
const btnNao = document.getElementById('btn-nao');
const hintMessage = document.getElementById('hint-message');
const buttonsArea1 = document.getElementById('buttons-area-1');
const btnProximo = document.getElementById('btn-proximo');
const dateInput = document.getElementById('date-input');
const timeInput = document.getElementById('time-input');
const btnData = document.getElementById('btn-data');
const foodGrid = document.getElementById('food-grid');
const btnBora = document.getElementById('btn-bora');
const activityGrid = document.getElementById('activity-grid');
const btnVibe = document.getElementById('btn-vibe');

function showScreen(screenNumber) {
  screens.forEach((screen) => screen.classList.remove('active'));
  const target = document.getElementById(`screen-${screenNumber}`);
  if (target) target.classList.add('active');
}

function formatDate(dateString) {
  if (!dateString) return '—';
  const [year, month, day] = dateString.split('-').map(Number);
  return `${String(day).padStart(2, '0')} de ${MESES[month - 1]} de ${year}`;
}

function formatTime(timeString) {
  if (!timeString) return '—';
  return timeString;
}

function updateSummary() {
  document.getElementById('summary-date').textContent = formatDate(state.date);
  document.getElementById('summary-time').textContent = formatTime(state.time);
  document.getElementById('summary-food').textContent =
    state.food ? `${state.foodIcon} ${state.food}` : '—';
  document.getElementById('summary-activity').textContent =
    state.activity ? `${state.activityIcon} ${state.activity}` : '—';
}

function setupOptionGrid(grid, stateKey, iconKey) {
  const buttons = grid.querySelectorAll('.option-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      state[stateKey] = btn.dataset.value;
      state[iconKey] = btn.dataset.icon;
    });
  });
}

let isMovingNao = false;

function moveNaoButton() {
  if (isMovingNao) return;
  isMovingNao = true;

  requestAnimationFrame(() => {
    const area = buttonsArea1.getBoundingClientRect();
    const btn = btnNao;
    const btnWidth = btn.offsetWidth || 100;
    const btnHeight = btn.offsetHeight || 40;

    btn.classList.add('fleeing');

    const maxX = area.width - btnWidth - 8;
    const maxY = area.height - btnHeight - 8;

    const newX = 8 + Math.random() * Math.max(maxX, 0);
    const newY = 8 + Math.random() * Math.max(maxY, 0);

    btn.style.left = `${newX}px`;
    btn.style.top = `${newY}px`;

    naoDodgeCount++;

    if (naoDodgeCount === 1) {
      hintMessage.textContent = 'PENSA BEM...';
    } else if (naoDodgeCount >= 2) {
      hintMessage.textContent = 'POR FAVOR!!';
    }

    setTimeout(() => { isMovingNao = false; }, 150);
  });
}

function isNearNaoButton(clientX, clientY) {
  const rect = btnNao.getBoundingClientRect();
  const padding = 60;
  return (
    clientX >= rect.left - padding &&
    clientX <= rect.right + padding &&
    clientY >= rect.top - padding &&
    clientY <= rect.bottom + padding
  );
}

btnNao.addEventListener('mouseenter', moveNaoButton);
btnNao.addEventListener('click', (e) => {
  e.preventDefault();
  moveNaoButton();
});

document.addEventListener('mousemove', (e) => {
  const screen1 = document.getElementById('screen-1');
  if (!screen1.classList.contains('active')) return;
  if (isNearNaoButton(e.clientX, e.clientY)) {
    moveNaoButton();
  }
});

document.addEventListener('touchmove', (e) => {
  const screen1 = document.getElementById('screen-1');
  if (!screen1.classList.contains('active')) return;
  const touch = e.touches[0];
  if (touch && isNearNaoButton(touch.clientX, touch.clientY)) {
    moveNaoButton();
  }
}, { passive: true });

btnSim.addEventListener('click', () => showScreen(2));

btnProximo.addEventListener('click', () => showScreen(3));

btnData.addEventListener('click', () => {
  if (!dateInput.value) {
    dateInput.focus();
    return;
  }
  if (!timeInput.value) {
    timeInput.focus();
    return;
  }
  state.date = dateInput.value;
  state.time = timeInput.value;
  showScreen(4);
});

btnBora.addEventListener('click', () => {
  if (!state.food) return;
  showScreen(5);
});

btnVibe.addEventListener('click', () => {
  if (!state.activity) return;
  updateSummary();
  showScreen(6);
});

setupOptionGrid(foodGrid, 'food', 'foodIcon');
setupOptionGrid(activityGrid, 'activity', 'activityIcon');

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
dateInput.min = tomorrow.toISOString().split('T')[0];
dateInput.value = tomorrow.toISOString().split('T')[0];
timeInput.value = '19:00';

function createFloatingHearts() {
  const container = document.querySelector('.hearts-bg');
  const heartCount = 18;

  for (let i = 0; i < heartCount; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart-particle';
    heart.textContent = '♥';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${12 + Math.random() * 18}px`;
    heart.style.animationDuration = `${10 + Math.random() * 14}s`;
    heart.style.animationDelay = `${Math.random() * 12}s`;
    container.appendChild(heart);
  }
}

createFloatingHearts();

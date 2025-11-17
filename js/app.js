// Estructura de datos principal
let gameData = [];
let originalGameData = []; // Para poder reiniciar el juego

// Constantes del juego
const INITIAL_LIVES = 3;
const WINNING_SCORE = 5;
const HAPPY_NINJA_SCORE = 3;

// Elementos del DOM
const questionModal = document.getElementById('questionModal');
const resultModal = document.getElementById('resultModal');
const wheelEl = document.getElementById('wheel');
const wheelLightsEl = document.getElementById('wheelLights');
const spinBtn = document.getElementById('spinBtn');
const scoreEl = document.getElementById('score');
const livesContainer = document.getElementById('livesContainer');
const categoryNameEl = document.getElementById('categoryName');
const questionTitle = document.getElementById('questionTitle');
const optionsEl = document.getElementById('options');
const timerFill = document.getElementById('timerFill');
const nextBtn = document.getElementById('nextBtn');
const resultSection = document.getElementById('resultSection');
const resultTitle = document.getElementById('resultTitle');
const resultText = document.getElementById('resultText');
const resultAvatar = document.getElementById('resultAvatar');
const resultScore = document.getElementById('resultScore');
const resultLives = document.getElementById('resultLives');
const restartBtn = document.getElementById('restartBtn');
const ninjaContainer = document.getElementById('ninjaContainer');
document.addEventListener('DOMContentLoaded', () => {
  const shareBtn = document.getElementById('shareResultBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', handleShareResult);
  }
});

// Estado del juego
let score = 0;
let lives = INITIAL_LIVES;
let currentQuestion = null;
let spinning = false;
let currentRotation = 0;
let timerInterval = null;

// Loader control
function showLoader() {
  document.getElementById("loader").style.display = "flex";
}

function hideLoader() {
  document.getElementById("loader").style.display = "none";
}


// Cargar datos
async function loadData() {
  showLoader();
  try {
    const response = await fetch('data/questions.json');
    originalGameData = await response.json();
    gameData = structuredClone(originalGameData);

    renderWheel();
    updateCategoriesList();
  } catch (err) {
    console.error('Error cargando datos:', err);
    gameData = [];
  } finally {
    setTimeout(() => hideLoader(), 600); // mini delay elegante
  }
}



function renderWheel() {
  requestAnimationFrame(() => {
    const wheelDiameter = wheelEl.offsetWidth;
    const labelRadius = (wheelDiameter / 2) * 0.7;
    const fontSize = Math.max(8, Math.floor(wheelDiameter / 30));
    const labelWidth = Math.floor(wheelDiameter / 4);

    const gradParts = gameData.map((c, i) => {
      const start = (i / gameData.length) * 360;
      const end = ((i + 1) / gameData.length) * 360;
      return `${c.color} ${start}deg ${end}deg`;
    });

    wheelEl.style.background = `conic-gradient(${gradParts.join(',')})`;
    wheelEl.innerHTML = "";

    gameData.forEach((c, i) => {
      const angle = ((i + 0.5) / gameData.length) * 360;
      const rad = (angle * Math.PI) / 180;

      const label = document.createElement("div");
      label.textContent = c.name;
      label.classList.add("category-label");
      label.style.position = "absolute";
      label.style.left = `calc(50% + ${Math.cos(rad) * labelRadius}px)`;
      label.style.top = `calc(50% + ${Math.sin(rad) * labelRadius}px)`;
      label.style.transform = `translate(-50%, -50%) rotate(${angle + 90}deg)`;
      label.style.color = "white";
      label.style.fontSize = `${fontSize}px`;
      label.style.fontWeight = "600";
      label.style.textShadow = "0 0 4px rgba(0,0,0,0.7)";
      label.style.pointerEvents = "none";
      label.style.width = `${labelWidth}px`;
      label.style.textAlign = "center";
      
      wheelEl.appendChild(label);
    });
  });
}

function generateWheelLights() {
  wheelLightsEl.innerHTML = '';
  const lightCount = 12;
  
  for (let i = 0; i < lightCount; i++) {
    const angle = (i / lightCount) * Math.PI * 2;
    const radius = 205;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    
    const light = document.createElement('div');
    light.className = 'light';
    light.style.position = 'absolute';
    light.style.left = `calc(50% + ${x}px)`;
    light.style.top = `calc(50% + ${y}px)`;
    light.style.transform = 'translate(-50%, -50%)';
    
    wheelLightsEl.appendChild(light);
  }
}

function updateCategoriesList() {
  const categoriesListEl = document.getElementById('categoriesList');
  const list = gameData.map(c => 
    `<div style="margin: 6px 0; padding: 6px; background: rgba(0,234,255,0.1); border-radius: 4px; font-size: 0.85rem; border-left: 3px solid ${c.color};">● ${c.name}</div>`
  ).join('');
  categoriesListEl.innerHTML = list || 'Cargando categorías...';
}

function updateLivesDisplay() {
  let hearts = '';
  for (let i = 0; i < INITIAL_LIVES; i++) {
    hearts += `<span class="heart ${i >= lives ? 'empty' : ''}">❤️</span>`;
  }
  livesContainer.innerHTML = hearts;
}

function updateNinja() {
  if (lives === 0) {
    ninjaContainer.textContent = '💀';
  } else if (lives === 1) {
    ninjaContainer.textContent = '😰';
  } else if (score >= HAPPY_NINJA_SCORE) {
    ninjaContainer.textContent = '🤩';
  } else {
    ninjaContainer.textContent = '🧑🏻‍💻';
  }
}

// Inicializar
loadData().then(() => {
  updateLivesDisplay();
  generateWheelLights();
});


// Evento: SPIN
spinBtn.addEventListener('click', () => {
  if (spinning || gameData.length === 0 || lives <= 0) return;
  
  spinning = true;
  spinBtn.disabled = true;
  updateNinja();

  const randomRotation = Math.random() * 360;
  const extraSpins = (Math.floor(Math.random() * 4) + 4) * 360;
  const finalRotation = extraSpins + randomRotation;

  currentRotation += finalRotation;
  
  wheelEl.style.transition = 'transform 4s cubic-bezier(.15,.9,.2,1)';
  wheelEl.style.transform = `rotate(${currentRotation}deg)`;

  wheelEl.addEventListener('transitionend', onSpinEnd, { once: true });
});

function onSpinEnd() {
  spinning = false;
  spinBtn.disabled = true;

  const numCategories = gameData.length;
  const segmentAngle = 360 / numCategories;
  const normalizedAngle = currentRotation % 360;
  const effectiveAngle = (360 - normalizedAngle + 270) % 360;
  const chosenIndex = Math.floor(effectiveAngle / segmentAngle);
  
  const category = gameData[chosenIndex];

  if (!category) {
    console.error("No se pudo determinar la categoría. Índice:", chosenIndex);
    spinBtn.disabled = false;
    return;
  }
  
  categoryNameEl.textContent = `Categoría: ${category.name}`;

  const questionsPool = category.questions;
  if (!questionsPool || questionsPool.length === 0) {
    showResult('Sin Preguntas', '🤷', false, `No quedan preguntas para: ${category.name}.`);
    return;
  }
  
  const questionIndex = Math.floor(Math.random() * questionsPool.length);
  const question = questionsPool[questionIndex];
  
  // Eliminar la pregunta del pool para no repetirla
  questionsPool.splice(questionIndex, 1);
  
  showQuestion(question);
}

function showQuestion(q) {
  currentQuestion = q;
  questionTitle.textContent = q.text;
  optionsEl.innerHTML = '';
  
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.dataset.index = idx;
    btn.addEventListener('click', onSelectOption);
    optionsEl.appendChild(btn);
  });

  questionModal.classList.remove('hidden');
  nextBtn.classList.add('hidden');
  startTimer(15);
}

function startTimer(seconds) {
  clearInterval(timerInterval);
  let left = seconds;
  timerFill.style.width = '100%';
  
  timerInterval = setInterval(() => {
    left--;
    const pct = Math.max(0, (left / seconds) * 100);
    timerFill.style.width = pct + '%';
    
    if (left <= 0) {
      clearInterval(timerInterval);
      onTimeUp();
    }
  }, 1000);
}

function onSelectOption(e) {
  if (!currentQuestion) return;
  
  clearInterval(timerInterval);
  const sel = Number(e.currentTarget.dataset.index);
  const btns = [...optionsEl.children];
  btns.forEach(b => b.disabled = true);
  const correct = currentQuestion.answer;
  
  if (sel === correct) {
    e.currentTarget.classList.add('correct');
    score += 1;
    scoreEl.textContent = score;
    setTimeout(() => showFeedback(true), 800);
  } else {
    e.currentTarget.classList.add('wrong');
    btns.forEach(b => {
      if (Number(b.dataset.index) === correct) b.classList.add('correct');
    });
    lives -= 1;
    updateLivesDisplay();
    setTimeout(() => showFeedback(false), 900);
  }
  
  updateNinja();
}

function onTimeUp() {
  if (!currentQuestion) return;
  
  const btns = [...optionsEl.children];
  btns.forEach(b => b.disabled = true);
  const correct = currentQuestion.answer;
  btns.forEach(b => {
    if (Number(b.dataset.index) === correct) b.classList.add('correct');
  });
  
  lives -= 1;
  updateLivesDisplay();  
  setTimeout(() => showFeedback(false), 900);
  updateNinja();
}

function showFeedback(correct) {
  nextBtn.classList.remove('hidden');
  nextBtn.onclick = () => {
    questionModal.classList.add('hidden');
    currentQuestion = null;
    
    if (lives <= 0) {
      showResult('Game Over', '💀', false);

    } else if (score >= WINNING_SCORE) {
      showResult('¡Ganaste!', '🤩', true);
    } else {
      categoryNameEl.textContent = 'Categoría: —';
      spinBtn.disabled = false;
    }
  };
}

function showResult(title, avatar, won, customText = '') {
  resultTitle.textContent = title;
  resultAvatar.textContent = avatar;
  resultScore.textContent = score;
  resultLives.textContent = lives;
  
  if (customText) {
    resultText.textContent = customText;
  } else if (won) {
    resultText.textContent = `🎉 ¡Felicidades! Acumulaste ${score} puntos`;
    resultSection.classList.remove('lose');
  } else {
    resultText.textContent = `😞Sigue Practicando o la 🤖IA  te Reemplazará. Tu puntuación final es ${score} puntos.`;
    resultSection.classList.add('lose');
  }
  
  resultModal.classList.remove('hidden');
  questionModal.classList.add('hidden');
  spinBtn.disabled = true;
}

function handleShareResult() {
  const popup = document.createElement('div');
  popup.className = 'share-popup';  // ← Cambiar a 'share-popup'
  
  const message = `
    <div class="share-popup-content">
      <div class="share-popup-header">
        <h3>Compartir DevRoulette</h3>
        <button class="close-share-btn" type="button">✕</button>
      </div>
      <div class="share-popup-body">
        <p style="font-size: 0.9rem; margin-bottom: 15px; text-align: center;">
          🎡 Te invito a jugar DevRoulette 🔥<br>
          ¡Probá si podés superar mi puntuación!
        </p>
        <div class="share-popup-row">
          <input id="shareLink" type="text" value="${window.location.href}" readonly />
          <button id="copyShareBtn" type="button">Copiar</button>
        </div>
        <button id="closeSharePopup" class="close-share-btn" type="button">Cerrar</button>
      </div>
    </div>
  `;

  popup.innerHTML = message;
  document.body.appendChild(popup);

  // Copiar
  popup.querySelector('#copyShareBtn').addEventListener('click', () => {
    const input = popup.querySelector('#shareLink');
    input.select();
    document.execCommand('copy');

    popup.querySelector('#copyShareBtn').textContent = '✓ ¡Copiado!';
    setTimeout(() => {
      popup.querySelector('#copyShareBtn').textContent = 'Copiar';
    }, 1800);
  });

  // Cerrar con botón
  popup.querySelector('#closeSharePopup').addEventListener('click', () => {
    popup.remove();
  });

  // Cerrar al clickear fuera
  popup.addEventListener('click', (e) => {
    if (e.target === popup) {
      popup.remove();
    }
  });

  // Cerrar
  popup.querySelector('#closeSharePopup').addEventListener('click', () => {
    popup.remove();
  });
}


// Reiniciar juego
restartBtn.addEventListener('click', () => {
  score = 0;
  lives = INITIAL_LIVES;
  currentQuestion = null;
  scoreEl.textContent = score;
  
  // Recargar las preguntas para la nueva partida
  gameData = structuredClone(originalGameData);
  
  updateLivesDisplay();
  updateNinja();
  renderWheel();
  updateCategoriesList();
  
  resultModal.classList.add('hidden');
  spinBtn.disabled = false;
  categoryNameEl.textContent = 'Categoría: —';
});
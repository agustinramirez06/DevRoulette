// Seleccionar todos los botones de navegación
const navButtons = document.querySelectorAll('.nav-btn');
const articleSections = document.querySelectorAll('.article-section');
const progressBar = document.getElementById('progressBar');
const readingProgress = document.getElementById('readingProgress');
const currentSectionDisplay = document.getElementById('currentSection');

// Mapeo de secciones a títulos
const sectionTitles = {
  'intro': '¿Qué es Angular?',
  'historia': 'Historia de Angular',
  'ventajas': 'Ventajas de Angular',
  'desventajas': 'Desventajas de Angular',
  'caracteristicas': 'Características Principales',
  'comparacion': 'Angular vs React vs Vue'
};



// Función para mostrar una sección
function showSection(sectionId) {
  // Ocultar todas las secciones
  articleSections.forEach(section => {
    section.classList.remove('active');
  });

  // Mostrar la sección seleccionada
  const activeSection = document.getElementById(sectionId);
  if (activeSection) {
    activeSection.classList.add('active');
    updateCurrentSection(sectionId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Actualizar botones activos
  navButtons.forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.section === sectionId) {
      btn.classList.add('active');
    }
  });
}

// Función para actualizar la sección actual en el sidebar derecho
function updateCurrentSection(sectionId) {
  const title = sectionTitles[sectionId] || 'Sección';
  currentSectionDisplay.textContent = title;
}

// Función para actualizar la barra de progreso
function updateProgressBar() {
  const windowHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight - windowHeight;
  const scrolled = window.scrollY;
  const scrollPercent = (scrolled / documentHeight) * 100;

  progressBar.style.width = scrollPercent + '%';
  readingProgress.textContent = Math.round(scrollPercent) + '% completado';
}

// Event listeners para los botones de navegación
navButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const sectionId = btn.dataset.section;
    showSection(sectionId);
  });
});

// Event listener para el scroll (actualizar barra de progreso)
window.addEventListener('scroll', updateProgressBar);

// Inicializar
window.addEventListener('load', () => {
  updateProgressBar();
  updateCurrentSection('intro');
});

// Actualizar progreso al cambiar el tamaño de la ventana
window.addEventListener('resize', updateProgressBar);
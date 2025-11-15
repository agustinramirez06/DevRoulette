# 🎡 GEMINI.md - DevRoulette MVP

**Última actualización:** Noviembre 2025  
**Versión:** 1.0.0-MVP  
**Estado:** En desarrollo

---

## 📑 Tabla de Contenidos

1. [Descripción General](#descripción-general)
2. [Estructura del Proyecto](#estructura-del-proyecto)
3. [Arquitectura](#arquitectura)
4. [Tecnologías](#tecnologías)
5. [Funcionalidades](#funcionalidades)
6. [Componentes](#componentes)
7. [Flujo de la Aplicación](#flujo-de-la-aplicación)
8. [Estilos y Diseño](#estilos-y-diseño)
9. [Estado del Juego](#estado-del-juego)
10. [API de Datos](#api-de-datos)
11. [Roadmap Futuro](#roadmap-futuro)

---

## 🎯 Descripción General

**DevRoulette** es una aplicación interactiva de trivia gamificada que combina una ruleta giratoria con un sistema de preguntas y respuestas. Los usuarios giran la ruleta para seleccionar una categoría, responden preguntas en tiempo real y acumulan puntos.

### Características Principales

- 🎡 **Ruleta interactiva** con animación fluida
- ❤️ **Sistema de vidas** (3 vidas iniciales)
- ⭐ **Sistema de puntos** (victoria al alcanzar 5 puntos)
- ⏱️ **Timer por pregunta** (15 segundos)
- 🥷 **Personaje dinámico** que reacciona al estado del juego
- 🌟 **Luces parpadeantes** alrededor de la ruleta
- 📱 **Diseño responsive** (mobile-first)
- 🎨 **Estilo neón oscuro** con tema cyberpunk

---

## 📁 Estructura del Proyecto

```
/quiz-angular/
│
├── index.html                    # Página principal
├── css/
│   └── styles.css               # Estilos globales y responsivos
├── js/
│   └── app.js                   # Lógica principal del juego
├── data/
│   └── questions.json           # Base de datos de preguntas
├── README.md                    # Documentación del proyecto
└── GEMINI.md                    # Este archivo
```

### Descripción de Archivos

| Archivo | Propósito | Responsabilidades |
|---------|-----------|-------------------|
| `index.html` | Estructura HTML | Maquetación, elementos del DOM |
| `styles.css` | Estilos CSS | Diseño visual, animaciones, responsive |
| `app.js` | Lógica JavaScript | Juego, interacciones, estado |
| `questions.json` | Base de datos | Categorías y preguntas |

---

## 🏗️ Arquitectura

### Diagrama de Componentes

```
┌─────────────────────────────────────────┐
│          DEVROUELTTE APP                │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────────────────────────────┐  │
│  │         HEADER (STATS)           │  │
│  │  Puntos: 0 | Vidas: ❤️❤️❤️       │  │
│  └──────────────────────────────────┘  │
│                                         │
│  ┌──────────────────┐  ┌─────────────┐ │
│  │  WHEEL SECTION   │  │   SIDEBAR   │ │
│  │  ┌────────────┐  │  │  • Progreso │ │
│  │  │   RULETA   │  │  │  • Categorías│ │
│  │  │  (Girada)  │  │  │  • Objetivo │ │
│  │  │ +Luces+    │  │  └─────────────┘ │
│  │  │  Puntero   │  │                   │
│  │  │  [SPIN]    │  │                   │
│  │  └────────────┘  │                   │
│  └──────────────────┘                   │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │    QUESTIONS SECTION (hidden)    │  │
│  │  Pregunta | Timer | Opciones A-D│  │
│  └──────────────────────────────────┘  │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │    RESULT SECTION (hidden)       │  │
│  │  ¡Ganaste! | Avatar | Stats     │  │
│  └──────────────────────────────────┘  │
│                                         │
└─────────────────────────────────────────┘
```

### Capas de la Aplicación

```
PRESENTACIÓN (HTML/CSS)
    ↓
LÓGICA (JavaScript)
    ↓
DATOS (JSON)
```

---

## 💻 Tecnologías

### Frontend Stack

| Tecnología | Versión | Uso |
|-----------|---------|-----|
| **HTML5** | 5 | Estructura semántica |
| **CSS3** | 3 | Estilos, animaciones, gradientes |
| **JavaScript (ES6+)** | ES2020+ | Lógica, eventos, DOM manipulation |
| **JSON** | - | Almacenamiento de preguntas |

### Dependencias

- **Ninguna** - Proyecto vanilla (sin librerías)

### Navegadores Soportados

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Dispositivos móviles (iOS Safari, Chrome Android)

---

## ⚙️ Funcionalidades

### 1. Sistema de Ruleta

**Descripción:** Ruleta giratoria con 6 categorías de colores distintos.

**Características:**
- Giro aleatorio (3-6 vueltas + posición final)
- Animación suave (4 segundos)
- Selección de categoría automática
- Etiquetas visibles con nombres de categorías
- Anillo exterior rotativo con animación
- 12 luces parpadeantes alrededor


### 2. Sistema de Preguntas

**Descripción:** Preguntas con 4 opciones de respuesta múltiple.
**Características:**
- Selección aleatoria
- Validación inmediata
- Feedback visual (verde/rojo)
- Timer de 15 segundos

**Flujo:**
1. Usuario presiona SPIN
2. Ruleta gira y selecciona categoría
3. Se muestra pregunta aleatoria de esa categoría
4. Usuario elige respuesta (A, B, C, D)
5. Se valida y muestra resultado

### 3. Sistema de Vidas

**Descripción:** 3 vidas iniciales, pierde una por respuesta incorrecta.

**Reglas:**
- Inicio: 3 vidas ❤️❤️❤️
- Respuesta incorrecta: -1 vida
- Tiempo agotado: -1 vida
- 0 vidas: GAME OVER

**Visualización:**
- Corazones animados en header
- Corazones vacíos (opacidad 0.3) cuando se pierden

### 4. Sistema de Puntos

**Descripción:** Acumular puntos por respuestas correctas.

**Reglas:**
- Respuesta correcta: +1 punto
- Respuesta incorrecta: +0 puntos
- Objetivo: 5 puntos para ganar
- Se muestra en tiempo real en header

### 5. Timer

**Descripción:** Cuenta regresiva de 15 segundos por pregunta.

**Características:**
- Barra de progreso visual
- Desacelera linealmente
- Gradiente azul-verde
- Si termina: respuesta incorrecta automática
- Se cancela al seleccionar opción

### 6. Personaje Dinámico (Ninja)

**Descripción:** Emoji 🥷 que cambia según el estado del juego.

**Estados:**
- 🥷 Neutral (inicio)
- 🤩 Feliz (3+ puntos)
- 😰 Asustado (1 vida restante)
- 💀 Muerto (0 vidas)

**Animación:**
- Float continuo (sube/baja)
- Drop shadow neón
- Cambios instantáneos de expresión

### 7. Luces Parpadeantes

**Descripción:** 12 puntos de luz alrededor de la ruleta.

**Características:**
- Alternancia de colores (cian/azul)
- Parpadeo con escala 0.8x → 1.6x
- Desfase de 0.3 segundos entre luces
- Box-shadow múltiple para intensidad
- Z-index negativo para no interferir

---

## 🔄 Flujo de la Aplicación

### Diagrama de Estados

```
┌─────────────────┐
│  INICIO JUEGO   │
│ 3 vidas, 0 pts  │
└────────┬────────┘
         │
         ▼
    ┌──────────────┐
    │ SPIN RULETA  │
    │ (4 segundos) │
    └────────┬─────┘
             │
             ▼
    ┌──────────────────┐
    │ MOSTRAR PREGUNTA │
    │ (Categoría)      │
    └────────┬─────────┘
             │
             ▼
    ┌───────────────────────┐
    │ TIMER (15 segundos)   │
    │ Usuario selecciona    │
    │ opción A, B, C o D    │
    └─────────┬─────────────┘
              │
         ┌────┴────┐
         │          │
         ▼          ▼
    ✅ CORRECTO  ❌ INCORRECTO
    +1 punto     -1 vida
         │          │
         └────┬─────┘
              │
    ┌─────────▼──────────┐
    │ ¿Vidas = 0?        │
    │ ¿Puntos >= 5?      │
    └──────┬───┬──────┬──┘
           │   │      │
       SÍ │   │      │ SÍ
        GAME│  │OVER  │
         WIN│  NO
           │   │
           ▼   ▼
        ┌──────────────┐
        │ MOSTRAR      │
        │ RESULTADO    │
        └────┬─────────┘
             │
             ▼
        ┌──────────────┐
        │ REINICIAR    │
        │ JUEGO        │
        └──────────────┘
```

### Secuencia Típica de Juego

```
1. LOAD DATA
   └─> Cargar categorías y preguntas desde JSON

2. RENDER WHEEL
   └─> Crear ruleta con gradientes
   └─> Generar luces parpadeantes
   └─> Posicionar etiquetas de categorías

3. WAIT FOR SPIN
   └─> Usuario presiona botón SPIN
   └─> Deshabilitar botón durante animación

4. ANIMATE SPIN
   └─> Calcular ángulo final aleatorio
   └─> Aplicar transform rotate
   └─> Esperar 4 segundos

5. ON SPIN END
   └─> Detectar categoría seleccionada
   └─> Obtener preguntas de esa categoría
   └─> Mostrar pregunta aleatoria

6. SHOW QUESTION
   └─> Iniciar timer (15s)
   └─> Mostrar opciones A-D
   └─> Esperar click del usuario

7. ON ANSWER
   ├─> Si respuesta correcta:
   │   └─> +1 punto
   │   └─> Mostrar verde
   │   └─> Actualizar avatar
   └─> Si respuesta incorrecta:
       └─> -1 vida
       └─> Mostrar rojo
       └─> Mostrar respuesta correcta

8. CHECK WIN CONDITION
   ├─> Si vidas = 0: GAME OVER
   ├─> Si puntos >= 5: YOU WIN
   └─> Si no: volver a SPIN

9. SHOW RESULT
   └─> Mostrar pantalla de resultado
   └─> Opción para reiniciar
```

---

## 🎨 Estilos y Diseño

### Paleta de Colores

```css
--bg: #050510                    /* Fondo oscuro principal */
--bg-card: #0d0d1a              /* Fondo de tarjetas */
--neon-blue: #00eaff            /* Azul neón principal */
--neon-purple: #c77dff          /* Púrpura neón */
--neon-green: #7ee787           /* Verde neón */
--accent: #ffb86b               /* Naranja/oro */
--text: #e4e4e4                 /* Texto claro */
--muted: #6b7280                /* Texto muted */
--danger: #ff5f5f               /* Rojo peligro */
--success: #5fff9f              /* Verde éxito */
```

### Tipografía

- **Font Family:** Poppins, Inter, system-ui, sans-serif
- **Tamaños:**
  - Header: 1.8rem
  - Pregunta: 1.3rem
  - Opciones: 0.95rem
  - Resultado: 2.2rem

### Animaciones Principales

| Nombre | Duración | Efecto |
|--------|----------|--------|
| `float` | 3s | Personaje flotando |
| `heartbeat` | 0.6s | Corazones parpadeando |
| `spin-outer` | 12s | Anillo girando |
| `twinkle-light` | 1.5s | Luces parpadeando |
| `pulse` | 2s | Puntero pulsando |
| `fadeIn` | 0.8s | Fade in de pregunta |
| `slideIn` | 0.6s | Slide in de resultado |
| `bounce` | 0.6s | Avatar rebotando |

### Responsive Design

```css
/* Desktop */
@media (min-width: 1024px) {
  .game-area { flex-direction: row; }
  .wheel-wrap { width: 420px; }
}

/* Tablet/Mobile */
@media (max-width: 1024px) {
  .game-area { flex-direction: column; }
  .sidebar { width: 100%; }
}

/* Mobile */
@media (max-width: 600px) {
  .header { flex-direction: column; }
  .wheel-wrap { width: 300px; }
  .wheel { width: 280px; }
  .options { grid-template-columns: 1fr; }
}
```

---

## 🎮 Estado del Juego

### Variables de Estado Globales

```javascript
let CATEGORIES = []           // Array de categorías
let QUESTIONS = []            // Array de preguntas
let score = 0                 // Puntos actuales
let lives = 3                 // Vidas restantes
let currentQuestion = null    // Pregunta actual
let spinning = false          // Ruleta girando
let currentRotation = 0       // Rotación acumulativa
let timerInterval = null      // ID del timer
```

### Transiciones de Estado

```
loadData()
  ├─> CATEGORIES ← fetch questions.json
  ├─> QUESTIONS ← fetch questions.json
  └─> renderWheel()
      └─> generateWheelLights()

onSpinClick()
  ├─> spinning = true
  ├─> chosen = random(0, CATEGORIES.length)
  └─> wheelEl.style.transform = rotate(...)

onSpinEnd()
  ├─> spinning = false
  ├─> pool = QUESTIONS.filter(cat)
  └─> showQuestion(random(pool))

onSelectOption()
  ├─> if correct:
  │   ├─> score++
  │   └─> updateScore()
  └─> else:
      ├─> lives--
      └─> updateLives()

checkWinCondition()
  ├─> if lives <= 0: showResult(LOSE)
  ├─> if score >= 5: showResult(WIN)
  └─> else: allow next spin
```

---

## 📡 API de Datos

### Estructura de `questions.json`

```json
{
  "categories": [
    {
      "id": "cat1",
      "name": "Angular",
      "color": "#FFB86B"
    }
  ],
  "questions": [
    {
      "id": "q1",
      "category": "cat1",
      "text": "¿Qué es un componente en Angular?",
      "options": [
        "Una directiva",
        "Un servicio",
        "Una unidad reutilizable",
        "Una librería"
      ],
      "answer": 2
    }
  ]
}
```

### Funciones de Carga

```javascript
async function loadData() {
  const response = await fetch('data/questions.json');
  const data = await response.json();
  CATEGORIES = data.categories;
  QUESTIONS = data.questions;
}

function getQuestionsByCategory(categoryId) {
  return QUESTIONS.filter(q => q.category === categoryId);
}
```

---

## 🚀 Roadmap Futuro

### V1.1 (Próximas mejoras)

- [] ventanas popup de resultado y seleccion de preguntas
- [ ] Refactorizar estilos inline a CSS puro
- [ ] Agregar sonidos (efectos de spin, respuesta correcta, etc)
- [ ] Dificultad progresiva (preguntas más difíciles con puntos)
- [ ] Leaderboard local (localStorage)
- [ ] Más categorías (20+)
- [ ] Modo multijugador (competencia local)

---

## 🔧 Guía de Desarrollo

### Agregar Nueva Categoría

1. Editar `data/questions.json`
2. Agregar objeto a `categories[]`
3. Asignar color único
4. Agregar preguntas con ese `category_id`
5. La ruleta se actualiza automáticamente

### Cambiar Número de Vidas

```javascript
// En app.js
let lives = 5; // Cambiar de 3 a 5
```

### Cambiar Puntos para Ganar

```javascript
// En showFeedback()
} else if (score >= 10) { // Cambiar de 5 a 10
  showResult('¡Ganaste!', '🤩', true);
}
```

### Cambiar Tiempo del Timer

```javascript
// En showQuestion()
startTimer(20); // Cambiar de 15 a 20 segundos
```

---

## 📝 Notas y Consideraciones

### Decisiones de Arquitectura

1. **Vanilla JS sin frameworks:** Proyecto MVP ligero, enfocado en funcionalidad
2. **Estilos inline en JS (temporal):** Los estilos de etiquetas de ruleta están en JS por cálculos dinámicos; será refactorizado a CSS puro en V1.1
3. **Datos en JSON local:** MVP sin backend; escalable a API en V2.0
4. **Event-driven:** Todo basado en eventos del usuario

### Limitaciones Actuales

- ❌ Sin persistencia de datos (localStorage pendiente)
- ❌ Sin sonidos
- ❌ Sin multiplayer
- ❌ Sin base de datos
- ⚠️ Solo 18 preguntas (expandible)

### Mejores Prácticas Aplicadas

- ✅ Separación de responsabilidades (HTML/CSS/JS)
- ✅ Nomenclatura clara y consistente
- ✅ Comentarios en código complejo
- ✅ Mobile-first responsive design
- ✅ Accesibilidad básica (emojis descriptivos)
- ✅ Código DRY (Don't Repeat Yourself)

---

## 📚 Referencias Externas

- [MDN Web Docs - CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Animations)
- [CSS Tricks - Conic Gradient](https://css-tricks.com/conic-gradients/)
- [JavaScript.info - Events](https://javascript.info/events)
- [Web.dev - Responsive Design](https://web.dev/responsive-web-design-basics/)


---

## 👤 Información del Proyecto

- **Nombre:** DevRoulette
- **Tipo:** Juego educativo interactivo
- **Público objetivo:** Desarrolladores (dev trivia)
- **Idioma:** Español
- **Licencia:** MIT (pendiente)
- **Autor:** Tu nombre
- **Estado:** MVP Funcional ✅

---

## 🤝 Contribuir

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

**Documento generado automáticamente - Última actualización: 2025**
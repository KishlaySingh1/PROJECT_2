/* ==========================================================================
   UI INTERACTION ANIMATIONS, MODALS & LIVE CODE PLAYGROUNDS
   ========================================================================== */

// Open Planet Modal Window
function openPlanetModal(planet) {
  const overlay = document.getElementById('planet-modal-overlay');
  const icon = document.getElementById('modal-icon');
  const title = document.getElementById('modal-title');
  const tagline = document.getElementById('modal-tagline');
  const body = document.getElementById('modal-body');

  if (!overlay || !body) return;

  if (icon) icon.className = planet.icon || 'fas fa-globe';
  if (title) title.innerText = planet.name.toUpperCase();
  if (tagline) tagline.innerText = planet.tagline;
  
  body.innerHTML = planet.contentHTML;

  overlay.classList.add('active');
  soundEngine.playClick();

  // Initialize interactive widgets if available
  setTimeout(() => {
    if (planet.id === 'html') {
      runHtmlPlayground();
    }
    initMultiLevelQuiz(planet.id);
  }, 100);
}

// Close Planet Modal Window
function closePlanetModal() {
  const overlay = document.getElementById('planet-modal-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    soundEngine.playClick();
  }
}

// Live HTML Code Playground Runner
function runHtmlPlayground() {
  const input = document.getElementById('html-code-input');
  const output = document.getElementById('html-code-output');
  if (input && output) {
    output.innerHTML = input.value;
  }
}

// Live Glassmorphism CSS Demo Updater
function updateGlassDemo() {
  const blurVal = document.getElementById('glass-blur-range')?.value || 16;
  const opVal = (document.getElementById('glass-op-range')?.value || 75) / 100;
  const demoBox = document.getElementById('glass-demo-box');

  if (demoBox) {
    demoBox.style.backdropFilter = `blur(${blurVal}px)`;
    demoBox.style.background = `rgba(8, 14, 30, ${opVal})`;
  }
}

// Sci-Fi Calculator Logic for JavaScript Planet
let calcCurrentVal = '0';

function calcInput(char) {
  if (calcCurrentVal === '0') {
    calcCurrentVal = char;
  } else {
    calcCurrentVal += char;
  }
  const display = document.getElementById('calc-display');
  if (display) display.value = calcCurrentVal;
  soundEngine.playClick();
}

function calcClear() {
  calcCurrentVal = '0';
  const display = document.getElementById('calc-display');
  if (display) display.value = calcCurrentVal;
  soundEngine.playClick();
}

function calcEqual() {
  try {
    // Safe evaluation of mathematical expression
    calcCurrentVal = String(Function(`"use strict"; return (${calcCurrentVal})`)());
  } catch (e) {
    calcCurrentVal = 'ERROR';
  }
  const display = document.getElementById('calc-display');
  if (display) display.value = calcCurrentVal;
  soundEngine.playClick();
}

// Live Sorting Visualizer for Algorithms Planet
function startSortVisualizer() {
  const container = document.getElementById('sort-bar-container');
  if (!container) return;

  const array = [65, 20, 85, 40, 95, 30, 70, 50, 10, 90, 45, 75];
  container.innerHTML = '';

  const bars = array.map((val) => {
    const bar = document.createElement('div');
    bar.style.flex = '1';
    bar.style.height = `${val}%`;
    bar.style.background = 'var(--cyan-glow)';
    bar.style.borderRadius = '4px 4px 0 0';
    bar.style.transition = 'height 0.2s ease, background 0.2s ease';
    container.appendChild(bar);
    return { val, element: bar };
  });

  // Bubble Sort Animation Steps
  let i = 0, j = 0;
  function sortStep() {
    if (i < bars.length) {
      if (j < bars.length - i - 1) {
        bars[j].element.style.background = 'var(--alert-red)';
        bars[j+1].element.style.background = 'var(--alert-red)';

        if (bars[j].val > bars[j+1].val) {
          // Swap values
          let tempVal = bars[j].val;
          bars[j].val = bars[j+1].val;
          bars[j+1].val = tempVal;

          bars[j].element.style.height = `${bars[j].val}%`;
          bars[j+1].element.style.height = `${bars[j+1].val}%`;
        }

        setTimeout(() => {
          bars[j].element.style.background = 'var(--cyan-glow)';
          bars[j+1].element.style.background = 'var(--cyan-glow)';
          j++;
          sortStep();
        }, 150);
      } else {
        bars[bars.length - i - 1].element.style.background = 'var(--matrix-green)';
        j = 0;
        i++;
        sortStep();
      }
    } else {
      showToast('Sorting Complete!', 'success');
    }
  }

  sortStep();
}

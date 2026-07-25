/* ==========================================================================
   APPLICATION ENTRY POINT & STARTUP TERMINAL LOADER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Sound Engine
  soundEngine.init();

  // Run Terminal Boot Sequence
  runTerminalBootSequence();

  // Initialize UI Controls
  setupHUDControls();
});

function runTerminalBootSequence() {
  const terminalLoader = document.getElementById('terminal-loader');
  const outputBox = document.getElementById('terminal-output');
  
  if (!terminalLoader || !outputBox) {
    initApp();
    return;
  }

  const bootSequence = [
    "Initializing Knowledge Galaxy...",
    "Loading Universe Physics Engine...",
    "Creating Solar Systems...",
    "Synthesizing Nebula Particles...",
    "Scanning Technologies...",
    "Generating Planets...",
    "Loading Personal Database: Kishlay Singh...",
    "Establishing Cyberpunk HUD...",
    "Connecting Recruiter...",
    "Welcome Explorer."
  ];

  let currentLine = 0;

  function typeLine() {
    if (currentLine < bootSequence.length) {
      soundEngine.playTyping();
      const p = document.createElement('div');
      p.className = 'terminal-line';
      p.innerText = `> ${bootSequence[currentLine]}`;
      outputBox.appendChild(p);
      
      currentLine++;
      setTimeout(typeLine, MathUtils.randomRange(200, 600));
    } else {
      setTimeout(() => {
        finishBootSequence(terminalLoader);
      }, 1000);
    }
  }

  // Start sequence
  setTimeout(typeLine, 500);
}

function skipBootSequence() {
  const terminalLoader = document.getElementById('terminal-loader');
  if (terminalLoader) {
    finishBootSequence(terminalLoader);
  }
}

function finishBootSequence(terminalLoader) {
  soundEngine.playPlanetFly();
  document.body.classList.add('hyperdrive-active');
  
  // Fade out loader
  terminalLoader.style.transition = 'opacity 0.8s ease';
  terminalLoader.style.opacity = '0';
  
  setTimeout(() => {
    terminalLoader.style.display = 'none';
    document.body.classList.remove('hyperdrive-active');
    initApp();
  }, 800);
}

function initApp() {
  // Initialize all engines
  galaxyEngine.init();
  galaxySearch.init();

  // Show welcome toast
  setTimeout(() => {
    showToast('Knowledge Galaxy Initialized. Drag to orbit, scroll to zoom.', 'success');
  }, 1000);

  // Auto-play ambient drone
  soundEngine.playAmbiance();
}

function setupHUDControls() {
  // Zoom In / Zoom Out Controls
  const zoomInBtn = document.getElementById('btn-zoom-in');
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', () => spaceCamera.zoomIn());
  }

  const zoomOutBtn = document.getElementById('btn-zoom-out');
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', () => spaceCamera.zoomOut());
  }

  // Audio Toggle
  const audioBtn = document.getElementById('btn-toggle-audio');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      const isMuted = soundEngine.toggleMute();
      if (isMuted) {
        audioBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        audioBtn.style.color = 'var(--alert-red)';
      } else {
        audioBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        audioBtn.style.color = 'var(--cyan-glow)';
      }
    });
  }

  // High Contrast Toggle
  const contrastBtn = document.getElementById('btn-toggle-contrast');
  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
      soundEngine.playClick();
      if (document.body.classList.contains('high-contrast')) {
        showToast('High Contrast Mode Enabled', 'info');
        contrastBtn.style.color = '#fff';
      } else {
        showToast('High Contrast Mode Disabled', 'info');
        contrastBtn.style.color = 'var(--cyan-glow)';
      }
    });
  }

  // Reset Camera View
  const resetBtn = document.getElementById('btn-reset-view');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      spaceCamera.resetView();
      soundEngine.playClick();
    });
  }
}

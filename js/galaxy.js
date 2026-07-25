/* ==========================================================================
   SOLAR ENGINE & CANVAS 2D/3D RENDER LOOP
   ========================================================================== */

class GalaxyEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.miniMapCanvas = null;
    this.miniMapCtx = null;
    this.width = 0;
    this.height = 0;
    
    this.hoveredPlanet = null;
    this.selectedPlanet = null;
    this.sunRotation = 0;
    this.frameCount = 0;
  }

  init() {
    this.canvas = document.getElementById('galaxy-canvas');
    this.ctx = this.canvas.getContext('2d');
    
    this.miniMapCanvas = document.getElementById('mini-map-canvas');
    this.miniMapCtx = this.miniMapCanvas ? this.miniMapCanvas.getContext('2d') : null;

    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Initialize Particles & Background
    spaceParticles.init(this.width, this.height);

    // Setup Interaction Listeners
    this.setupListeners();

    // Start 60 FPS Render Loop
    this.render();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    if (this.miniMapCanvas) {
      this.miniMapCanvas.width = 180;
      this.miniMapCanvas.height = 180;
    }
  }

  setupListeners() {
    const container = document.getElementById('galaxy-container');

    // Drag Controls
    container.addEventListener('mousedown', (e) => {
      spaceCamera.startDrag(e.clientX, e.clientY);
    });

    window.addEventListener('mousemove', (e) => {
      spaceCamera.onDrag(e.clientX, e.clientY);
      this.checkHover(e.clientX, e.clientY);
    });

    window.addEventListener('mouseup', () => {
      spaceCamera.endDrag();
    });

    // Zoom Control (Smooth Cursor Anchored)
    container.addEventListener('wheel', (e) => {
      e.preventDefault();
      spaceCamera.handleZoom(e.deltaY, e.clientX, e.clientY, this.width, this.height);
    }, { passive: false });

    // Touch Support for Mobile Drag/Zoom
    let lastTouchDist = 0;
    container.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        spaceCamera.startDrag(e.touches[0].clientX, e.touches[0].clientY);
      } else if (e.touches.length === 2) {
        lastTouchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    });

    container.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1) {
        spaceCamera.onDrag(e.touches[0].clientX, e.touches[0].clientY);
        this.checkHover(e.touches[0].clientX, e.touches[0].clientY);
      } else if (e.touches.length === 2) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const delta = lastTouchDist - dist;
        spaceCamera.handleZoom(delta * 4, midX, midY, this.width, this.height);
        lastTouchDist = dist;
      }
    });

    container.addEventListener('touchend', () => {
      spaceCamera.endDrag();
    });

    // Click / Tap Planet Trigger
    container.addEventListener('click', (e) => {
      if (this.hoveredPlanet) {
        this.selectPlanet(this.hoveredPlanet);
      }
    });
  }

  // Mouse Picking / Hover Detection
  checkHover(mouseX, mouseY) {
    let found = null;
    for (let p of PlanetData) {
      const screenPos = spaceCamera.worldToScreen(p.x, p.y, this.width, this.height);
      const hitRadius = Math.max(p.radius * spaceCamera.zoom, 18);
      const dist = MathUtils.distance(mouseX, mouseY, screenPos.x, screenPos.y);

      if (dist <= hitRadius) {
        found = p;
        break;
      }
    }

    if (found !== this.hoveredPlanet) {
      this.hoveredPlanet = found;
      if (found) {
        soundEngine.playHover();
        document.body.style.cursor = 'pointer';
      } else {
        document.body.style.cursor = 'grab';
      }
    }
  }

  // Select Planet and Fly Camera / Open Modal
  selectPlanet(planet) {
    this.selectedPlanet = planet;
    spaceCamera.flyTo(planet.x, planet.y, 2.2);

    // Update Radar Display
    const radarTarget = document.getElementById('radar-target-name');
    const radarDist = document.getElementById('radar-target-dist');
    const radarCat = document.getElementById('radar-target-cat');
    if (radarTarget) radarTarget.innerText = planet.name.toUpperCase();
    if (radarDist) radarDist.innerText = Math.round(planet.orbitRadius);
    if (radarCat) radarCat.innerText = planet.category;

    // Show Planet Modal Window
    openPlanetModal(planet);
  }

  // 60 FPS Canvas Render Loop
  render() {
    this.frameCount++;
    spaceCamera.update();

    // Clear Canvas
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw Starfield & Particle System
    spaceParticles.updateAndDraw(this.ctx, this.width, this.height, spaceCamera);

    // 2. Draw Central Sun (Glowing Star Core)
    this.drawSun();

    // 3. Update Orbit Angles & Render Planets
    this.updateAndDrawPlanets();

    // 4. Render Mini Galaxy Map
    this.renderMiniMap();

    requestAnimationFrame(() => this.render());
  }

  // Render Glowing Sun Flare Corona at (0,0)
  drawSun() {
    const sunScreen = spaceCamera.worldToScreen(0, 0, this.width, this.height);
    const sunRadius = 65 * spaceCamera.zoom;

    this.ctx.save();

    // Outer Solar Corona Glow
    const outerGrad = this.ctx.createRadialGradient(
      sunScreen.x, sunScreen.y, sunRadius * 0.2,
      sunScreen.x, sunScreen.y, sunRadius * 3.5
    );
    outerGrad.addColorStop(0, 'rgba(255, 220, 100, 0.9)');
    outerGrad.addColorStop(0.3, 'rgba(255, 140, 0, 0.4)');
    outerGrad.addColorStop(0.7, 'rgba(255, 80, 0, 0.15)');
    outerGrad.addColorStop(1, 'transparent');

    this.ctx.beginPath();
    this.ctx.arc(sunScreen.x, sunScreen.y, sunRadius * 3.5, 0, Math.PI * 2);
    this.ctx.fillStyle = outerGrad;
    this.ctx.fill();

    // Sun Core Surface
    const coreGrad = this.ctx.createRadialGradient(
      sunScreen.x - sunRadius * 0.3, sunScreen.y - sunRadius * 0.3, 0,
      sunScreen.x, sunScreen.y, sunRadius
    );
    coreGrad.addColorStop(0, '#ffffff');
    coreGrad.addColorStop(0.4, '#ffdd44');
    coreGrad.addColorStop(0.8, '#ff8800');
    coreGrad.addColorStop(1, '#ff3300');

    this.ctx.beginPath();
    this.ctx.arc(sunScreen.x, sunScreen.y, sunRadius, 0, Math.PI * 2);
    this.ctx.fillStyle = coreGrad;
    this.ctx.shadowBlur = 40;
    this.ctx.shadowColor = '#ffaa00';
    this.ctx.fill();

    this.ctx.restore();
  }

  // Update Orbit Math and Draw Planets
  updateAndDrawPlanets() {
    const labelLayer = document.getElementById('planet-labels-layer');
    let labelHTML = '';

    for (let p of PlanetData) {
      // Advance Orbit Angle
      p.angle += p.orbitSpeed;
      p.x = Math.cos(p.angle) * p.orbitRadius;
      p.y = Math.sin(p.angle) * p.orbitRadius;

      const screen = spaceCamera.worldToScreen(p.x, p.y, this.width, this.height);
      const isHovered = (this.hoveredPlanet === p);

      // 1. Draw Elliptical Orbit Ring Line
      this.drawOrbitRing(p.orbitRadius);

      // 2. Draw Planet Surface Shader Body
      const displayRadius = (isHovered ? p.radius * 1.25 : p.radius) * spaceCamera.zoom;

      this.ctx.save();

      // Planet Atmosphere Glow
      this.ctx.beginPath();
      this.ctx.arc(screen.x, screen.y, displayRadius * 1.4, 0, Math.PI * 2);
      const atmGrad = this.ctx.createRadialGradient(
        screen.x, screen.y, displayRadius * 0.8,
        screen.x, screen.y, displayRadius * 1.5
      );
      atmGrad.addColorStop(0, p.glowColor);
      atmGrad.addColorStop(1, 'transparent');
      this.ctx.fillStyle = atmGrad;
      this.ctx.globalAlpha = isHovered ? 0.8 : 0.4;
      this.ctx.fill();

      // Planetary Rings (if enabled)
      if (p.ring) {
        this.ctx.beginPath();
        this.ctx.ellipse(
          screen.x, screen.y,
          displayRadius * 2.2, displayRadius * 0.6,
          Math.PI / 6, 0, Math.PI * 2
        );
        this.ctx.strokeStyle = p.glowColor;
        this.ctx.lineWidth = 3 * spaceCamera.zoom;
        this.ctx.globalAlpha = 0.6;
        this.ctx.stroke();
      }

      // Main Planet Body Specular Radial Gradient
      const planetGrad = this.ctx.createRadialGradient(
        screen.x - displayRadius * 0.3, screen.y - displayRadius * 0.3, 0,
        screen.x, screen.y, displayRadius
      );
      planetGrad.addColorStop(0, p.colorGradient[0]);
      planetGrad.addColorStop(0.6, p.colorGradient[1]);
      planetGrad.addColorStop(1, p.colorGradient[2]);

      this.ctx.beginPath();
      this.ctx.arc(screen.x, screen.y, displayRadius, 0, Math.PI * 2);
      this.ctx.fillStyle = planetGrad;
      this.ctx.shadowBlur = isHovered ? 25 : 10;
      this.ctx.shadowColor = p.glowColor;
      this.ctx.globalAlpha = 1;
      this.ctx.fill();

      this.ctx.restore();

      // Generate Floating HTML Label Position
      if (screen.x >= -50 && screen.x <= this.width + 50 && screen.y >= -50 && screen.y <= this.height + 50) {
        labelHTML += `
          <div class="planet-hud-tag" style="left: ${screen.x}px; top: ${screen.y - displayRadius - 8}px;" onclick="galaxyEngine.selectPlanet(PlanetData.find(pl => pl.id === '${p.id}'))">
            <div class="planet-tag-pill">
              <i class="${p.icon}"></i> ${p.name}
            </div>
            <div class="tag-indicator"></div>
          </div>
        `;
      }
    }

    if (labelLayer) {
      labelLayer.innerHTML = labelHTML;
    }
  }

  // Draw Subtle Circular Orbit Ring
  drawOrbitRing(radius) {
    const center = spaceCamera.worldToScreen(0, 0, this.width, this.height);
    const rx = radius * spaceCamera.zoom;
    const ry = radius * spaceCamera.zoom * spaceCamera.tilt;

    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.ellipse(center.x, center.y, rx, ry, spaceCamera.rotation, 0, Math.PI * 2);
    this.ctx.strokeStyle = 'rgba(0, 243, 255, 0.08)';
    this.ctx.lineWidth = 1;
    this.ctx.setLineDash([4, 8]);
    this.ctx.stroke();
    this.ctx.restore();
  }

  // Render Mini Galaxy Map Radar HUD
  renderMiniMap() {
    if (!this.miniMapCtx) return;
    const ctx = this.miniMapCtx;
    const size = 180;
    const center = size / 2;

    ctx.clearRect(0, 0, size, size);

    // Central Sun Dot
    ctx.beginPath();
    ctx.arc(center, center, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#ffaa00';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#ffaa00';
    ctx.fill();

    // Map Scale Ratio
    const scale = 0.06;

    // Draw Planet Dots on Radar
    for (let p of PlanetData) {
      const mx = center + p.x * scale;
      const my = center + p.y * scale;

      ctx.beginPath();
      ctx.arc(mx, my, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = p.glowColor;
      ctx.fill();
    }

    // Camera Current Target Reticle
    const camMx = center + (-spaceCamera.x) * scale;
    const camMy = center + (-spaceCamera.y) * scale;

    ctx.beginPath();
    ctx.arc(camMx, camMy, 6, 0, Math.PI * 2);
    ctx.strokeStyle = '#00f3ff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

// Global Galaxy Engine Instance
const galaxyEngine = new GalaxyEngine();

/* ==========================================================================
   CAMERA & SPATIAL VIEWPORT CONTROLLER
   ========================================================================== */

class GalaxyCamera {
  constructor() {
    // Spatial coordinates & orientation
    this.x = 0;
    this.y = 0;
    this.zoom = 1;
    this.targetZoom = 1;
    this.rotation = 0;
    this.tilt = 0.55; // 3D tilt perspective factor
    
    // Target interpolation for smooth fly-to animation
    this.targetX = 0;
    this.targetY = 0;
    this.isFlying = false;
    
    // Velocity & Drag inertia tracking
    this.vx = 0;
    this.vy = 0;
    this.isDragging = false;
    this.lastMouseX = 0;
    this.lastMouseY = 0;
    this.lastDragTime = 0;
    
    // Bounds & Zoom Constraints
    this.minZoom = 0.35;
    this.maxZoom = 4.0;

    this.lastTime = performance.now();
  }

  update() {
    const now = performance.now();
    const dt = Math.min((now - this.lastTime) / 1000, 0.1); // Cap delta time at 100ms
    this.lastTime = now;

    // Smooth camera interpolation towards target position (Cinematic Slow Easing)
    const lerpSpeed = this.isFlying ? 0.035 : 0.055; // smoother easing
    
    this.x = MathUtils.lerp(this.x, this.targetX, lerpSpeed);
    this.y = MathUtils.lerp(this.y, this.targetY, lerpSpeed);
    this.zoom = MathUtils.lerp(this.zoom, this.targetZoom, lerpSpeed);

    // Apply inertia velocity when not dragging and not flying to a specific planet
    if (!this.isDragging && !this.isFlying) {
      if (Math.abs(this.vx) > 0.01 || Math.abs(this.vy) > 0.01) {
        this.targetX += this.vx;
        this.targetY += this.vy;
        this.vx *= 0.92; // Friction decay
        this.vy *= 0.92;
      } else {
        this.vx = 0;
        this.vy = 0;
      }
    }

    // Stop flying state when camera reaches close enough to target
    if (this.isFlying && Math.abs(this.x - this.targetX) < 0.5 && Math.abs(this.y - this.targetY) < 0.5 && Math.abs(this.zoom - this.targetZoom) < 0.01) {
      this.isFlying = false;
    }
  }

  // Pan Camera to specific world position smoothly
  flyTo(worldX, worldY, zoomLevel = 2.0) {
    this.targetX = -worldX;
    this.targetY = -worldY;
    this.targetZoom = zoomLevel;
    this.isFlying = true;
    this.vx = 0;
    this.vy = 0;
    soundEngine.playPlanetFly();
  }

  // Reset Camera to Central Overview
  resetView() {
    this.flyTo(0, 0, 1.0);
  }

  // Smooth Cursor-Anchored Zooming
  handleZoom(deltaY, mouseX = null, mouseY = null, canvasWidth = window.innerWidth, canvasHeight = window.innerHeight) {
    this.isFlying = false; // Override flying state if user manually zooms
    
    // Smooth exponential scaling based on scroll delta
    const zoomFactor = Math.exp(-deltaY * 0.0012); // smoother zoom scaling
    const newTargetZoom = MathUtils.clamp(this.targetZoom * zoomFactor, this.minZoom, this.maxZoom);

    if (mouseX !== null && mouseY !== null && Math.abs(newTargetZoom - this.targetZoom) > 0.001) {
      // Anchored zoom towards mouse cursor position
      const worldBefore = this.screenToWorld(mouseX, mouseY, canvasWidth, canvasHeight);
      this.targetZoom = newTargetZoom;
      
      // Adjust target position so the point under cursor remains stable
      const scaleRatio = 1 - (this.targetZoom / newTargetZoom);
      const dx = (mouseX - canvasWidth / 2) / this.targetZoom - (mouseX - canvasWidth / 2) / newTargetZoom;
      const dy = ((mouseY - canvasHeight / 2) / this.targetZoom - (mouseY - canvasHeight / 2) / newTargetZoom) / this.tilt;

      this.targetX -= dx * 0.5;
      this.targetY -= dy * 0.5;
    } else {
      this.targetZoom = newTargetZoom;
    }
  }

  // Button Zoom In
  zoomIn() {
    this.handleZoom(-150);
    soundEngine.playClick();
  }

  // Button Zoom Out
  zoomOut() {
    this.handleZoom(150);
    soundEngine.playClick();
  }

  // Directional Panning (Left, Right, Up, Down)
  panLeft(distance = 180) {
    this.isFlying = false;
    this.targetX += distance / this.zoom;
    soundEngine.playClick();
  }

  panRight(distance = 180) {
    this.isFlying = false;
    this.targetX -= distance / this.zoom;
    soundEngine.playClick();
  }

  panUp(distance = 180) {
    this.isFlying = false;
    this.targetY += distance / (this.zoom * this.tilt);
    soundEngine.playClick();
  }

  panDown(distance = 180) {
    this.isFlying = false;
    this.targetY -= distance / (this.zoom * this.tilt);
    soundEngine.playClick();
  }

  // Drag Controls with Velocity Inertia
  startDrag(mouseX, mouseY) {
    this.isDragging = true;
    this.isFlying = false;
    this.lastMouseX = mouseX;
    this.lastMouseY = mouseY;
    this.lastDragTime = performance.now();
    this.vx = 0;
    this.vy = 0;
  }

  onDrag(mouseX, mouseY) {
    if (!this.isDragging) return;
    const now = performance.now();
    const dt = Math.max((now - this.lastDragTime) / 1000, 0.001);
    
    const dx = (mouseX - this.lastMouseX) / this.zoom;
    const dy = (mouseY - this.lastMouseY) / this.zoom;

    this.targetX += dx;
    this.targetY += dy;

    // Calculate momentum velocity
    this.vx = dx * 0.3;
    this.vy = dy * 0.3;

    this.lastMouseX = mouseX;
    this.lastMouseY = mouseY;
    this.lastDragTime = now;
  }

  endDrag() {
    this.isDragging = false;
  }

  // Convert World Space coordinates to Screen Coordinates
  worldToScreen(worldX, worldY, canvasWidth, canvasHeight) {
    const cosR = Math.cos(this.rotation);
    const sinR = Math.sin(this.rotation);
    
    const rx = worldX * cosR - worldY * sinR;
    const ry = (worldX * sinR + worldY * cosR) * this.tilt;

    const screenX = (rx + this.x) * this.zoom + canvasWidth / 2;
    const screenY = (ry + this.y) * this.zoom + canvasHeight / 2;

    return { x: screenX, y: screenY };
  }

  // Convert Screen Coordinates back to World Space
  screenToWorld(screenX, screenY, canvasWidth, canvasHeight) {
    const unscaledX = (screenX - canvasWidth / 2) / this.zoom - this.x;
    const unscaledY = ((screenY - canvasHeight / 2) / this.zoom - this.y) / this.tilt;

    const cosR = Math.cos(-this.rotation);
    const sinR = Math.sin(-this.rotation);

    const worldX = unscaledX * cosR - unscaledY * sinR;
    const worldY = unscaledX * sinR + unscaledY * cosR;

    return { x: worldX, y: worldY };
  }
}

// Global Camera Instance
const spaceCamera = new GalaxyCamera();


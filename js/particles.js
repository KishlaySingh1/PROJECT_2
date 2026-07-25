/* ==========================================================================
   SPACE BACKGROUND, SPIRAL GALAXY ARMS & PARTICLE SYSTEM
   ========================================================================== */

class ParticleEngine {
  constructor() {
    this.stars = [];
    this.nebulaClouds = [];
    this.meteors = [];
    this.cosmicDust = [];
    this.galaxyParticles = [];
    this.starCount = 1400;
    this.galaxyRotation = 0;
  }

  init(width, height) {
    this.stars = [];
    this.nebulaClouds = [];
    this.meteors = [];
    this.cosmicDust = [];
    this.galaxyParticles = [];

    // 1. Create Depth-Parallax Stars
    const colors = ['#ffffff', '#00f3ff', '#b026ff', '#1868ff', '#ffdd44', '#ff8800'];
    for (let i = 0; i < this.starCount; i++) {
      this.stars.push({
        x: (Math.random() - 0.5) * 5000,
        y: (Math.random() - 0.5) * 5000,
        depth: Math.random() * 0.8 + 0.2, // Depth factor for parallax
        radius: Math.random() * 1.8 + 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random(),
        twinkleSpeed: Math.random() * 0.03 + 0.005
      });
    }

    // 2. Create Rotating Spiral Galaxy Arm Particles
    const armCount = 4;
    const particlesPerArm = 200;
    const galaxyColors = ['#00f3ff', '#b026ff', '#1868ff', '#ff0055', '#ffaa00', '#ffffff'];

    for (let arm = 0; arm < armCount; arm++) {
      const armAngleOffset = (arm * 2 * Math.PI) / armCount;
      for (let i = 0; i < particlesPerArm; i++) {
        const dist = Math.pow(i / particlesPerArm, 0.8) * 1800 + 80;
        const angle = armAngleOffset + (i / particlesPerArm) * Math.PI * 2.5 + (Math.random() - 0.5) * 0.4;
        
        this.galaxyParticles.push({
          dist: dist,
          angle: angle,
          speed: (1 / dist) * 12 + 0.0005,
          radius: Math.random() * 2.2 + 0.6,
          color: galaxyColors[Math.floor(Math.random() * galaxyColors.length)],
          alpha: Math.random() * 0.7 + 0.3
        });
      }
    }

    // 3. Create Cosmic Floating Dust
    for (let i = 0; i < 180; i++) {
      this.cosmicDust.push({
        x: (Math.random() - 0.5) * 3500,
        y: (Math.random() - 0.5) * 3500,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2.5 + 0.8,
        color: 'rgba(0, 243, 255, 0.4)'
      });
    }
  }

  // Spawn Shooting Meteor
  spawnMeteor() {
    if (Math.random() < 0.025 && this.meteors.length < 6) {
      this.meteors.push({
        x: (Math.random() - 0.5) * 2200,
        y: (Math.random() - 0.5) * 2200,
        length: Math.random() * 140 + 90,
        speed: Math.random() * 16 + 12,
        angle: Math.PI / 4, // 45 degree angle trajectory
        alpha: 1,
        color: Math.random() > 0.5 ? '#00f3ff' : '#b026ff'
      });
    }
  }

  updateAndDraw(ctx, width, height, camera) {
    // 1. Draw Depth Parallax Stars
    ctx.save();
    for (let star of this.stars) {
      const screen = camera.worldToScreen(star.x * star.depth, star.y * star.depth, width, height);
      if (screen.x < -10 || screen.x > width + 10 || screen.y < -10 || screen.y > height + 10) continue;

      star.alpha += star.twinkleSpeed;
      if (star.alpha > 1 || star.alpha < 0.2) {
        star.twinkleSpeed = -star.twinkleSpeed;
      }

      ctx.beginPath();
      ctx.arc(screen.x, screen.y, star.radius * camera.zoom * star.depth, 0, Math.PI * 2);
      ctx.fillStyle = star.color;
      ctx.globalAlpha = Math.max(0.1, star.alpha);
      ctx.shadowBlur = star.radius > 1.2 ? 8 : 0;
      ctx.shadowColor = star.color;
      ctx.fill();
    }
    ctx.restore();

    // 2. Draw Rotating Spiral Galaxy Arms Background
    this.galaxyRotation += 0.0008;
    ctx.save();
    for (let p of this.galaxyParticles) {
      p.angle += p.speed;
      const gx = Math.cos(p.angle) * p.dist;
      const gy = Math.sin(p.angle) * p.dist;

      const screen = camera.worldToScreen(gx, gy, width, height);
      if (screen.x < -20 || screen.x > width + 20 || screen.y < -20 || screen.y > height + 20) continue;

      const drawRadius = p.radius * camera.zoom;
      ctx.beginPath();
      ctx.arc(screen.x, screen.y, drawRadius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha * 0.7;
      ctx.shadowBlur = drawRadius > 1.5 ? 12 : 0;
      ctx.shadowColor = p.color;
      ctx.fill();
    }
    ctx.restore();

    // 3. Draw Cosmic Dust
    ctx.save();
    for (let dust of this.cosmicDust) {
      dust.x += dust.vx;
      dust.y += dust.vy;

      if (dust.x > 2500) dust.x = -2500;
      if (dust.x < -2500) dust.x = 2500;
      if (dust.y > 2500) dust.y = -2500;
      if (dust.y < -2500) dust.y = 2500;

      const screen = camera.worldToScreen(dust.x, dust.y, width, height);
      if (screen.x >= 0 && screen.x <= width && screen.y >= 0 && screen.y <= height) {
        ctx.beginPath();
        ctx.arc(screen.x, screen.y, dust.radius * camera.zoom, 0, Math.PI * 2);
        ctx.fillStyle = dust.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = dust.color;
        ctx.fill();
      }
    }
    ctx.restore();

    // 4. Update & Draw Meteors
    this.spawnMeteor();
    ctx.save();
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      let m = this.meteors[i];
      m.x += Math.cos(m.angle) * m.speed;
      m.y += Math.sin(m.angle) * m.speed;
      m.alpha -= 0.015;

      if (m.alpha <= 0) {
        this.meteors.splice(i, 1);
        continue;
      }

      const start = camera.worldToScreen(m.x, m.y, width, height);
      const end = camera.worldToScreen(
        m.x - Math.cos(m.angle) * m.length,
        m.y - Math.sin(m.angle) * m.length,
        width, height
      );

      const grad = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
      grad.addColorStop(0, m.color);
      grad.addColorStop(1, 'transparent');

      ctx.beginPath();
      ctx.moveTo(start.x, start.y);
      ctx.lineTo(end.x, end.y);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2 * camera.zoom;
      ctx.shadowBlur = 15;
      ctx.shadowColor = m.color;
      ctx.stroke();
    }
    ctx.restore();
  }
}

// Global Particle Engine Instance
const spaceParticles = new ParticleEngine();

/* ==========================================================================
   PLANET DATABASE, PROCEDURAL RENDERERS & MODAL CONTENT ENGINE
   Developer: Kishlay Singh
   ========================================================================== */

const PlanetData = [
  // 0. CENTRAL SUN CORE (DEVELOPER ROADMAP)
  {
    id: 'sun',
    name: 'Central Solar Core',
    category: 'Galactic Center',
    radius: 65,
    orbitRadius: 0,
    orbitSpeed: 0,
    angle: 0,
    colorGradient: ['#ffffff', '#ffdd44', '#ff3300'],
    glowColor: '#ffaa00',
    ring: true,
    tagline: 'Full Developer Mastery Roadmap: Where to Start & How to Learn',
    icon: 'fas fa-sun',
    renderType: 'sun-core',
    contentHTML: `
      <div class="cyber-card" style="border-color:var(--gold-sun); background:linear-gradient(135deg, rgba(20,12,4,0.95), rgba(40,24,8,0.95));">
        <div class="cyber-card-header">
          <i class="fas fa-sun" style="color:var(--gold-sun); font-size:1.8rem;"></i>
          <span class="cyber-card-title" style="font-size:1.4rem; color:var(--gold-sun);">CENTRAL SOLAR CORE: FULL DEVELOPER ROADMAP</span>
        </div>
        <p style="font-size:1.05rem; color:#fff;">Welcome to the origin point of Knowledge Galaxy! Here is Kishlay Singh's complete step-by-step learning roadmap detailing exactly where to start, what order to follow, and how to master software engineering from beginner to senior product architect level.</p>
      </div>

      <div class="cyber-card" style="border-left:4px solid var(--cyan-glow);">
        <h3 style="color:var(--cyan-glow); font-family:var(--font-title);"><i class="fas fa-layer-group"></i> PHASE 1: WEB FOUNDATIONS (START HERE)</h3>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Where to Start:</strong> Begin on the <strong>HTML5 Planet</strong> to understand document markup, semantic tags (&lt;header&gt;, &lt;article&gt;), and DOM hierarchy.</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 2:</strong> Fly to the <strong>CSS3 Planet</strong> to master Flexbox, CSS Grid layouts, custom CSS variables, keyframe animations, and Apple Vision Pro glassmorphism styling.</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 3:</strong> Master <strong>JavaScript (ES6+) Planet</strong> — Closures, Event Loop microtasks, Promises, Async/Await, Canvas 2D graphics, and Web Audio API synthesis.</p>
        <div style="font-size:0.8rem; color:var(--text-gold); margin-top:10px; font-weight:700;">★ Recommended Learning Path: HTML5 ➔ CSS3 ➔ JavaScript</div>
      </div>

      <div class="cyber-card" style="border-left:4px solid #00ff66;">
        <h3 style="color:#00ff66; font-family:var(--font-title);"><i class="fas fa-microchip"></i> PHASE 2: LOW-LEVEL SYSTEMS & ALGORITHMIC THINKING</h3>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Where to Start:</strong> Explore the <strong>C Language Planet</strong> to understand direct memory addresses, pointers (0x7fff), stack allocation, and registers.</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 2:</strong> Journey to the <strong>C++ Planet</strong> to master Object-Oriented Programming (OOP classes, inheritance), STL containers (std::vector, std::map), and performance engines.</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 3:</strong> Explore <strong>Data Structures</strong> (LinkedLists, Binary Trees, Heaps, Hash Maps) and <strong>Algorithms</strong> (Sorting, Binary Search, DFS/BFS, Dijkstra Pathfinding).</p>
        <div style="font-size:0.8rem; color:var(--text-gold); margin-top:10px; font-weight:700;">★ Recommended Learning Path: C ➔ C++ ➔ Data Structures ➔ Algorithms</div>
      </div>

      <div class="cyber-card" style="border-left:4px solid #b026ff;">
        <h3 style="color:#b026ff; font-family:var(--font-title);"><i class="fas fa-server"></i> PHASE 3: ENTERPRISE BACKEND & DATA MATRIX</h3>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Where to Start:</strong> Master the <strong>SQL Planet</strong> for relational databases, indexing, normalized ER schemas, and INNER/LEFT JOIN queries.</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 2:</strong> Master <strong>Python Planet</strong> for Data Science, Automation bots, and AI Machine Learning neural networks (PyTorch, FastAPI).</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 3:</strong> Master <strong>Java Planet</strong> for Enterprise Spring Boot microservices, Android applications, and JVM garbage collection architecture.</p>
        <div style="font-size:0.8rem; color:var(--text-gold); margin-top:10px; font-weight:700;">★ Recommended Learning Path: SQL ➔ Python ➔ Java</div>
      </div>

      <div class="cyber-card" style="border-left:4px solid #f05032;">
        <h3 style="color:#f05032; font-family:var(--font-title);"><i class="fas fa-code-branch"></i> PHASE 4: WORKFLOW, VERSION CONTROL & DEPLOYMENT</h3>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Where to Start:</strong> Master <strong>Git Planet</strong> for version control, commit trees, branching, rebasing, and conflict resolution.</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 2:</strong> Host projects on <strong>GitHub Planet</strong> to build an open-source contribution matrix and automated GitHub Actions CI/CD pipelines.</p>
        <p style="font-size:0.95rem; margin-top:6px;"><strong>Step 3:</strong> Master <strong>Linux & VS Code Planets</strong> for shell commands, grep/awk, permissions, and rapid editor workflows.</p>
        <div style="font-size:0.8rem; color:var(--text-gold); margin-top:10px; font-weight:700;">★ Recommended Learning Path: Git ➔ GitHub ➔ Linux ➔ VS Code</div>
      </div>

      <div class="cyber-card" style="border-left:4px solid var(--gold-sun);">
        <h3 style="color:var(--gold-sun); font-family:var(--font-title);"><i class="fas fa-rocket"></i> PHASE 5: CREATIVE PORTFOLIO & RECRUITER EXPLORATION</h3>
        <p style="font-size:0.95rem; margin-top:6px;">Explore Kishlay Singh's <strong>Project Satellites</strong>, verified <strong>Certificates</strong>, <strong>Education Timeline</strong> (JECRC University - B.Tech CSE), and <strong>2026-2030 Career Horizon</strong>!</p>
        <div style="font-size:0.8rem; color:var(--text-gold); margin-top:10px; font-weight:700;">★ Recommended Finale: Projects ➔ About Me ➔ Contact Sub-Space Station</div>
      </div>
    `
  },

  // 1. HTML PLANET
  {
    id: 'html',
    name: 'HTML5 Planet',
    category: 'Core Language',
    radius: 36,
    orbitRadius: 220,
    orbitSpeed: 0.0035,
    angle: 0,
    colorGradient: ['#ff5500', '#ff8800', '#aa2200'],
    glowColor: '#ff5500',
    ring: false,
    tagline: 'The Foundation of the Web Matrix',
    icon: 'fab fa-html5',
    renderType: 'lava',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-html5" style="color:#ff5500; font-size:1.5rem;"></i>
          <span class="cyber-card-title">HTML5 Architectural Blueprint</span>
        </div>
        <p>HTML (HyperText Markup Language) is the standard markup language for documents designed to be displayed in a web browser. It forms the structural backbone of every digital galaxy experience.</p>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-sitemap" style="color:var(--cyan-glow);"></i>
          <span class="cyber-card-title">DOM Tree Inspector & Semantic Layout</span>
        </div>
        <div style="font-family:var(--font-code); color:var(--cyan-glow); background:#040918; padding:15px; border-radius:10px; font-size:0.85rem;">
          &lt;!DOCTYPE html&gt;<br>
          &lt;html lang="en"&gt;<br>
          &nbsp;&nbsp;&lt;head&gt; &lt;title&gt;Knowledge Galaxy&lt;/title&gt; &lt;/head&gt;<br>
          &nbsp;&nbsp;&lt;body&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;header&gt;&lt;nav&gt;...&lt;/nav&gt;&lt;/header&gt;<br>
          &nbsp;&nbsp;&nbsp;&nbsp;&lt;main id="universe"&gt;...&lt;/main&gt;<br>
          &nbsp;&nbsp;&lt;/body&gt;<br>
          &lt;/html&gt;
        </div>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-code" style="color:var(--gold-sun);"></i>
          <span class="cyber-card-title">Live HTML Code Playground</span>
        </div>
        <div class="code-playground">
          <div class="playground-bar"><span>HTML LIVE EDITOR</span><button class="action-btn" style="padding:4px 12px; font-size:0.75rem;" onclick="runHtmlPlayground()">RUN CODE</button></div>
          <textarea id="html-code-input" class="playground-editor">&lt;div style="color:#00f3ff; font-family:sans-serif; text-shadow:0 0 10px #00f3ff;"&gt;
  &lt;h3&gt;Greetings from Kishlay's HTML World!&lt;/h3&gt;
  &lt;p&gt;Semantic markup rendered in 60 FPS Canvas space.&lt;/p&gt;
&lt;/div&gt;</textarea>
          <div id="html-code-output" class="playground-preview"></div>
        </div>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-question-circle" style="color:var(--matrix-green);"></i>
          <span class="cyber-card-title">HTML Mini Quiz</span>
        </div>
        <div id="quiz-container-html" class="quiz-box"></div>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: HTML5</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">The essential markup standard for defining semantic web structures and document trees.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Tim Berners-Lee</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1993 (HTML5 standard in 2014)</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Structuring content and accessible media on the World Wide Web.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">Semantic tags (&lt;header&gt;, &lt;article&gt;), Native Canvas 2D/3D, Audio/Video elements, Web Storage API.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Universal browser support, accessible markup, lightweight, SEO-friendly, zero compilation required.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Static structural markup only; requires CSS for presentation and JavaScript for dynamic interactivity.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Beginner Friendly (1 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Mandatory requirement for 100% of Web Engineers, Frontend Architects, and UI Designers worldwide.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Used by Google, Apple, Microsoft, Amazon, Netflix, Meta, and every website on Earth.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">Responsive Portfolios, WebGL 3D Games, Semantic Documentation Portals, PWA Web Applications.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">MDN Web Docs, W3C Specifications, WHATWG Living Standard.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Mastery / Expert (98%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Advanced Web Components, Shadow DOM encapsulations, Custom HTML CustomElement APIs.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">The non-negotiable bedrock of software development. Every developer must master semantic HTML5.</div></div>
        </div>
      </div>
    `
  },

  // 2. CSS PLANET
  {
    id: 'css',
    name: 'CSS3 Planet',
    category: 'Core Styling',
    radius: 40,
    orbitRadius: 320,
    orbitSpeed: 0.006,
    angle: 0.8,
    colorGradient: ['#00f3ff', '#1868ff', '#0044aa'],
    glowColor: '#00f3ff',
    ring: true,
    tagline: 'Glassmorphism, Animations & Crystal Aesthetic Visuals',
    icon: 'fab fa-css3-alt',
    renderType: 'crystal',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-css3-alt" style="color:#00f3ff; font-size:1.5rem;"></i>
          <span class="cyber-card-title">CSS3 & Glassmorphism Design System</span>
        </div>
        <p>CSS3 elevates raw HTML structures into futuristic Apple Vision Pro glassmorphic interfaces, smooth micro-animations, 3D CSS transforms, CSS Grid, and responsive Flexbox layouts.</p>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-sliders-h" style="color:var(--purple-glow);"></i>
          <span class="cyber-card-title">Interactive Glassmorphism Controls</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px;">
          <label>Blur Intensity: <input type="range" id="glass-blur-range" min="0" max="30" value="16" oninput="updateGlassDemo()"></label>
          <label>Opacity: <input type="range" id="glass-op-range" min="10" max="95" value="75" oninput="updateGlassDemo()"></label>
          <div id="glass-demo-box" style="padding:20px; border-radius:16px; border:1px solid #00f3ff; background:rgba(8,14,30,0.75); backdrop-filter:blur(16px); text-align:center; margin-top:10px;">
            <span style="color:#00f3ff; font-family:var(--font-title);">LIVE GLASSMORPHISM CARD PREVIEW</span>
          </div>
        </div>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-question-circle" style="color:var(--matrix-green);"></i>
          <span class="cyber-card-title">CSS3 Mini Quiz</span>
        </div>
        <div id="quiz-container-css" class="quiz-box"></div>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: CSS3</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">Style sheet language used for presenting and styling documents written in HTML markup.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Håkon Wium Lie</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1996 (CSS3 module system expanded in 2011)</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Visual styling, layout orchestration, responsive design, animations, and aesthetic polish.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">CSS Grid, Flexbox, Custom Properties (Variables), Keyframe Animations, Glassmorphism, Container Queries.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Complete separation of style and structure, GPU-accelerated smooth 60 FPS transitions, rich typography.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Browser compatibility edge cases, cascade specificity management complexity in large codebases.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Intermediate (2 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Essential skill for Creative Developers, UI/UX Specialists, Design Systems Engineers, and Frontend Architects.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Used by Stripe, Apple, Vercel, Spotify, Airbnb, Airbnb, Figma, and all modern web interfaces.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">Custom Design Systems, Glassmorphism HUD Dashboards, 3D CSS Cubes, Ultra Responsive Portfolios.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">CSS-Tricks, MDN Web Docs, Josh W Comeau CSS Course.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Mastery / Senior (96%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">CSS Houdini Paint Worklets and View Transitions API.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">A crucial language that bridges raw technical code with captivating human visual art.</div></div>
        </div>
      </div>
    `
  },

  // 3. JAVASCRIPT PLANET
  {
    id: 'javascript',
    name: 'JavaScript Planet',
    category: 'Core Logic',
    radius: 44,
    orbitRadius: 430,
    orbitSpeed: 0.0045,
    angle: 1.6,
    colorGradient: ['#ffdd00', '#ffaa00', '#886600'],
    glowColor: '#ffdd00',
    ring: true,
    tagline: 'High Voltage Dynamic Engine & ES6 Scripting',
    icon: 'fab fa-js-square',
    renderType: 'electric',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-js-square" style="color:#ffdd00; font-size:1.5rem;"></i>
          <span class="cyber-card-title">JavaScript ES6+ Engine</span>
        </div>
        <p>JavaScript is the programming language of the Web. It powers dynamic canvas graphics, Web Audio API sound synthesis, event loops, async promises, and real-time interactive galaxy calculations.</p>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-calculator" style="color:var(--cyan-glow);"></i>
          <span class="cyber-card-title">Interactive Sci-Fi Calculator Widget</span>
        </div>
        <div style="max-width:280px; margin:0 auto; background:#040918; padding:15px; border-radius:12px; border:1px solid #ffdd00;">
          <input type="text" id="calc-display" readonly style="width:100%; background:#000; color:#00f3ff; border:none; padding:10px; border-radius:6px; font-family:var(--font-code); font-size:1.2rem; text-align:right; margin-bottom:10px;" value="0">
          <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:8px;">
            <button class="quiz-btn" onclick="calcInput('7')">7</button>
            <button class="quiz-btn" onclick="calcInput('8')">8</button>
            <button class="quiz-btn" onclick="calcInput('9')">9</button>
            <button class="quiz-btn" style="color:#ffdd00;" onclick="calcInput('/')">/</button>
            <button class="quiz-btn" onclick="calcInput('4')">4</button>
            <button class="quiz-btn" onclick="calcInput('5')">5</button>
            <button class="quiz-btn" onclick="calcInput('6')">6</button>
            <button class="quiz-btn" style="color:#ffdd00;" onclick="calcInput('*')">*</button>
            <button class="quiz-btn" onclick="calcInput('1')">1</button>
            <button class="quiz-btn" onclick="calcInput('2')">2</button>
            <button class="quiz-btn" onclick="calcInput('3')">3</button>
            <button class="quiz-btn" style="color:#ffdd00;" onclick="calcInput('-')">-</button>
            <button class="quiz-btn" style="color:#ff0055;" onclick="calcClear()">C</button>
            <button class="quiz-btn" onclick="calcInput('0')">0</button>
            <button class="quiz-btn" style="color:#00ff66;" onclick="calcEqual()">=</button>
            <button class="quiz-btn" style="color:#ffdd00;" onclick="calcInput('+')">+</button>
          </div>
        </div>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-question-circle" style="color:var(--matrix-green);"></i>
          <span class="cyber-card-title">JavaScript Mini Quiz</span>
        </div>
        <div id="quiz-container-js" class="quiz-box"></div>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: JAVASCRIPT</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">High-level, lightweight, interpreted, prototype-based programming language powering client & server logic.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Brendan Eich (Netscape)</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1995</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Adding interactive behavior, event handling, canvas rendering, and async data communication to web apps.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">First-class functions, Closures, Event Loop, Promises / Async-Await, ES6 Modules, Canvas 2D/WebGL APIs.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Runs natively in all browsers, massive ecosystem, full-stack capability with Node.js, rapid prototyping.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Single-threaded event loop (mitigated by Web Workers), dynamic typing pitfalls without TypeScript.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Intermediate (3 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Unmatched demand for Full-Stack Developers, Frontend Specialists, and Creative Software Engineers.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Google, Facebook/Meta, Uber, PayPal, Microsoft, LinkedIn, Twitter/X, and 99% of global tech platforms.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">3D Canvas Solar System Engine, Real-time Chat Apps, Web Synth Audio Apps, Single Page Applications.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">You Don't Know JS (Kyle Simpson), Eloquent JavaScript, MDN Web Docs.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Expert / Advanced (95%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Deep WebAssembly (Wasm) Rust bindings for ultra-high-speed graphics calculation.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">The most versatile language in modern web technology. Absolute must-master for full-stack software mastery.</div></div>
        </div>
      </div>
    `
  },

  // 4. C PLANET
  {
    id: 'c',
    name: 'C Planet',
    category: 'Systems Language',
    radius: 35,
    orbitRadius: 540,
    orbitSpeed: 0.0038,
    angle: 2.4,
    colorGradient: ['#8899a6', '#445566', '#112233'],
    glowColor: '#8899a6',
    ring: false,
    tagline: 'Metal Cyber World: Pointers, Memory & Registers',
    icon: 'fas fa-microchip',
    renderType: 'metal',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-microchip" style="color:#8899a6; font-size:1.5rem;"></i>
          <span class="cyber-card-title">C Language Low-Level Architecture</span>
        </div>
        <p>C is the legendary foundation of modern computer science. It provides raw hardware access, manual memory allocation (malloc/free), stack management, and pointer arithmetic.</p>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-memory" style="color:var(--cyan-glow);"></i>
          <span class="cyber-card-title">Memory Allocation Block Visualizer</span>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <div style="border:1px solid #00f3ff; padding:10px; border-radius:6px; background:rgba(0,243,255,0.1); font-family:var(--font-code);">[ 0x7fff01 ]<br>int* ptr</div>
          <div style="border:1px solid #00ff66; padding:10px; border-radius:6px; background:rgba(0,255,102,0.1); font-family:var(--font-code);">[ 0x7fff05 ]<br>Heap Val: 42</div>
        </div>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: C</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">Procedural, low-level systems programming language offering direct control over CPU registers and RAM memory.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Dennis Ritchie (Bell Labs)</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1972</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Operating system kernel development, embedded systems, device drivers, and high-performance runtimes.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">Pointers & Memory Addresses, Structs, Preprocessor macros, Direct Hardware Register access.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Blazing fast execution speed, zero garbage collection overhead, tiny binary footprint.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Manual memory management (susceptible to buffer overflows/segfaults), lack of native OOP classes.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Hard (4 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Crucial for Embedded Systems Engineers, OS Developers, Cyber Security Researchers, and Kernel Engineers.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Linux Kernel, Windows OS Kernel, macOS/iOS Darwin Kernel, Database Storage Engines, Microcontrollers.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">Custom OS Kernel, Memory Allocator, Microcontroller Firmware, Custom Compiler.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">The C Programming Language (K&R), CS50 Harvard Course.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Proficient (88%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Deep exploration of Linux kernel driver development and ARM assembly interfacing.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">Learning C is essential for any programmer seeking true fundamental understanding of computer architecture.</div></div>
        </div>
      </div>
    `
  },

  // 5. C++ PLANET
  {
    id: 'cpp',
    name: 'C++ Planet',
    category: 'Systems Language',
    radius: 38,
    orbitRadius: 650,
    orbitSpeed: 0.0032,
    angle: 3.2,
    colorGradient: ['#00599c', '#004482', '#002244'],
    glowColor: '#00599c',
    ring: true,
    tagline: 'Cyber Machine World: OOP, Game Engines & STL',
    icon: 'fas fa-gamepad',
    renderType: 'cyber-machine',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-cogs" style="color:#00599c; font-size:1.5rem;"></i>
          <span class="cyber-card-title">C++ High Performance Game & Systems Engine</span>
        </div>
        <p>C++ builds upon C by introducing Object-Oriented Programming (OOP), Templates, Standard Template Library (STL), RAII memory safety, and multi-threading for Unreal Engine game development and high-frequency trading systems.</p>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: C++</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">General-purpose programming language with object-oriented, generic, and low-level memory features.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Bjarne Stroustrup</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1985</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">AAA Game Engines (Unreal Engine), GUI Frameworks, Financial Systems, Competitive Programming.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">OOP (Classes, Inheritance, Polymorphism), STL (std::vector, std::map), Templates, Smart Pointers.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">High performance, deterministic destruction (RAII), rich standard library, control over resources.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Complex language specification, steep learning curve, lengthy compilation times.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Hard (4.5 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">High-demand roles in Game Studios, Quantitative Finance, Graphics Software, and Autonomous Robotics.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Unreal Engine, Adobe Photoshop, Chrome V8 Engine, NASA Flight Systems, Bloomberg Trading Systems.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">3D Raytracer Engine, High-Frequency Trading Bot, Custom Physics Engine.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">A Tour of C++ (Stroustrup), LearnCPP.com, GeeksforGeeks.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Advanced (90%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Mastering modern C++20/C++23 Concepts, Coroutines, and Vulkan Graphics API integration.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">The ultimate powerhouse language for software engineers requiring raw CPU hardware efficiency.</div></div>
        </div>
      </div>
    `
  },

  // 6. PYTHON PLANET
  {
    id: 'python',
    name: 'Python Planet',
    category: 'AI & Data Language',
    radius: 42,
    orbitRadius: 770,
    orbitSpeed: 0.0028,
    angle: 4.1,
    colorGradient: ['#00ff66', '#00aa44', '#004411'],
    glowColor: '#00ff66',
    ring: false,
    tagline: 'Green Forest AI Matrix: Automation, ML & Data Science',
    icon: 'fab fa-python',
    renderType: 'forest',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-python" style="color:#00ff66; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Python Artificial Intelligence & Automation</span>
        </div>
        <p>Python is the premier language for Artificial Intelligence, Machine Learning, Deep Neural Networks (PyTorch/TensorFlow), Data Analytics, Web Scraping, and backend web APIs (FastAPI/Django).</p>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: PYTHON</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">Interpreted, high-level, dynamically typed language famous for clean syntax and scientific libraries.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Guido van Rossum</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1991</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">AI/ML Engineering, Data Science, Script Automation, Backend REST APIs, Scientific Computing.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">Clean indentation-based syntax, Rich PyPI library ecosystem, NumPy/Pandas, PyTorch, FastAPI.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Unmatched readability, rapid development cycles, vast community data science packages.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Slower execution compared to C++/Rust due to GIL (Global Interpreter Lock) and dynamic typing.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Beginner Friendly (1.5 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Top demand in AI/ML Engineering, Data Engineering, Automation Testing, and Data Science.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">OpenAI, Google DeepMind, NASA, Instagram, Spotify, Netflix, Dropbox.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">Neural Network Sentiment Classifier, Automated Web Crawler, Cyber Threat Scanner.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">Automate the Boring Stuff with Python, Python Crash Course, RealPython.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Expert (94%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Building custom LLM Transformers and distributed GPU cluster pipelines.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">Indispensable tool for the modern AI revolution. A mandatory superpower for every developer.</div></div>
        </div>
      </div>
    `
  },

  // 7. JAVA PLANET
  {
    id: 'java',
    name: 'Java Planet',
    category: 'Enterprise Language',
    radius: 39,
    orbitRadius: 890,
    orbitSpeed: 0.0024,
    angle: 5.0,
    colorGradient: ['#ff3300', '#bb1100', '#550000'],
    glowColor: '#ff3300',
    ring: true,
    tagline: 'Red Volcanic World: JVM, Spring Boot & Enterprise OOP',
    icon: 'fab fa-java',
    renderType: 'volcano',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-java" style="color:#ff3300; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Java Virtual Machine (JVM) Architecture</span>
        </div>
        <p>Java's "Write Once, Run Anywhere" philosophy powers enterprise microservices, Spring Boot backends, Android app development, and robust object-oriented software architectures.</p>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: JAVA</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">Class-based, object-oriented, strongly typed language designed to run on the Java Virtual Machine.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">James Gosling (Sun Microsystems / Oracle)</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1995</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Enterprise backend web services, banking infrastructure, Android apps, big data processing.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">Automatic Garbage Collection, Strong OOP enforcement, Spring Framework, Platform Independence (JVM).</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Highly scalable, robust multi-threading, massive enterprise adoption, backward compatibility.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Verbose boilerplate code, higher memory footprint compared to C/Rust.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Intermediate (3 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Massive demand in Fortune 500 Enterprise Corporations, Banking, and Large Backend Systems.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Amazon, Uber, LinkedIn, eBay, Goldman Sachs, Android OS platform.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">Spring Boot Microservices Banking Portal, Real-time Android Messenger App.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">Effective Java (Joshua Bloch), Head First Java, Baeldung Spring Tutorials.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Advanced (91%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Exploring Java Virtual Threads (Project Loom) for ultra-high throughput concurrent APIs.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">The gold standard for enterprise backend resilience and large-scale corporate software.</div></div>
        </div>
      </div>
    `
  },

  // 8. SQL PLANET
  {
    id: 'sql',
    name: 'SQL Planet',
    category: 'Database Language',
    radius: 37,
    orbitRadius: 1010,
    orbitSpeed: 0.0020,
    angle: 0.4,
    colorGradient: ['#b026ff', '#7000cc', '#300066'],
    glowColor: '#b026ff',
    ring: false,
    tagline: 'Database World: Floating Relational Tables & Queries',
    icon: 'fas fa-database',
    renderType: 'database',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-database" style="color:#b026ff; font-size:1.5rem;"></i>
          <span class="cyber-card-title">SQL Relational Data Matrix</span>
        </div>
        <p>SQL (Structured Query Language) is the domain-specific language for managing relational databases (PostgreSQL, MySQL, SQLite), indexing, ACID transactions, JOIN operations, and ER schemas.</p>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> LANGUAGE SUMMARY: SQL</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">Declarative language designed for storing, manipulating, and retrieving data in relational databases.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Donald D. Chamberlin & Raymond F. Boyce (IBM)</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">1974</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Querying structured data, managing indexes, transactions, joins, and database integrity.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">SELECT queries, INNER/LEFT JOINs, GROUP BY aggregations, ACID compliance, Views & Stored Procedures.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">High declarative power, standardized across DB engines, fast indexed retrieval.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Complex horizontal scaling for massive unstructured big data compared to NoSQL.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Beginner Friendly (2 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Universal requirement for Data Analysts, Backend Engineers, Database Administrators, and BI Leads.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">PostgreSQL, MySQL, Oracle DB, Microsoft SQL Server, SQLite (in every smartphone).</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">E-Commerce Relational Schema, Financial Audit Ledger DB, Analytics Data Warehouse.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">SQLBolt, Mode Analytics SQL Tutorial, PostgreSQL Official Docs.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Advanced / Master (93%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Mastering complex Window Functions, Partitioning, and Query Plan Optimization.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">Every developer must master SQL to efficiently store and query data in real-world applications.</div></div>
        </div>
      </div>
    `
  },

  // 9. GIT PLANET
  {
    id: 'git',
    name: 'Git Planet',
    category: 'Version Control',
    radius: 36,
    orbitRadius: 1120,
    orbitSpeed: 0.0018,
    angle: 1.2,
    colorGradient: ['#f05032', '#c03015', '#601000'],
    glowColor: '#f05032',
    ring: false,
    tagline: 'Version Control World: Commits, Branches & Merges',
    icon: 'fab fa-git-alt',
    renderType: 'commit-tree',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-git-alt" style="color:#f05032; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Git Distributed Version Control</span>
        </div>
        <p>Git tracks code changes across time lines, enabling seamless branch creation, merging, rebasing, cherry-picking, and collaborative team development.</p>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> TOOL SUMMARY: GIT</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">Distributed version control system for tracking changes in source code during software development.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Linus Torvalds</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">2005</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Source code version history, branch management, code collaboration, and release tagging.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">Distributed Repositories, SHA-1/SHA-256 Hashing, Branching & Merging, Rebase, Stash, Submodules.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Lightning fast local operations, complete history tracking, offline capabilities.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Steep learning curve for complex rebase conflict resolution.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Intermediate (2.5 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Mandatory requirement for 100% of professional software developers globally.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Used across all software companies, open-source projects, and engineering teams.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">Multi-branch Enterprise Monorepo, Automated CI/CD Deployment Git Hooks.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">Pro Git Book (Scott Chacon), Atlassian Git Tutorials.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Mastery / Expert (97%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Advanced Git internals, object reflog inspection, and custom hook scripting.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">The essential safety net and collaboration tool of modern software development.</div></div>
        </div>
      </div>
    `
  },

  // 10. GITHUB PLANET
  {
    id: 'github',
    name: 'GitHub Planet',
    category: 'Developer City',
    radius: 38,
    orbitRadius: 1230,
    orbitSpeed: 0.0016,
    angle: 2.1,
    colorGradient: ['#ffffff', '#888888', '#222222'],
    glowColor: '#ffffff',
    ring: true,
    tagline: 'Developer Metropolis: Repos, Contribution Heatmaps & Actions',
    icon: 'fab fa-github',
    renderType: 'dev-city',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-github" style="color:#fff; font-size:1.5rem;"></i>
          <span class="cyber-card-title">GitHub Developer City Hub</span>
        </div>
        <p>GitHub hosts Kishlay's open-source projects, contribution heatmaps, automated CI/CD workflows (GitHub Actions), Pull Requests, and developer profile portfolio showcases.</p>
      </div>

      <!-- MANDATORY LANGUAGE SUMMARY -->
      <div class="language-summary-wrapper">
        <div class="summary-heading"><i class="fas fa-star"></i> PLATFORM SUMMARY: GITHUB</div>
        <div class="summary-grid">
          <div class="summary-item"><div class="summary-label">Overview</div><div class="summary-value">The world's largest cloud platform for software development, code hosting, and open-source collaboration.</div></div>
          <div class="summary-item"><div class="summary-label">Creator</div><div class="summary-value">Tom Preston-Werner, Chris Wanstrath, PJ Hyett (Acquired by Microsoft)</div></div>
          <div class="summary-item"><div class="summary-label">Release Year</div><div class="summary-value">2008</div></div>
          <div class="summary-item"><div class="summary-label">Primary Purpose</div><div class="summary-value">Cloud repository hosting, Pull Request code reviews, CI/CD automation, community collaboration.</div></div>
          <div class="summary-item"><div class="summary-label">Key Features</div><div class="summary-value">GitHub Actions, Pull Requests, Code Spaces, Security Scanning, Issue Tracking, Discussions.</div></div>
          <div class="summary-item"><div class="summary-label">Advantages</div><div class="summary-value">Global developer community, seamless integration with IDEs, built-in CI/CD pipelines.</div></div>
          <div class="summary-item"><div class="summary-label">Limitations</div><div class="summary-value">Dependency on cloud availability for repository operations.</div></div>
          <div class="summary-item"><div class="summary-label">Syntax Difficulty</div><div class="summary-value">Easy (1.5 / 5)</div></div>
          <div class="summary-item"><div class="summary-label">Career Scope</div><div class="summary-value">Essential portfolio platform to demonstrate real code contributions to recruiters.</div></div>
          <div class="summary-item"><div class="summary-label">Industry Usage</div><div class="summary-value">Over 100 million developers and 90% of Fortune 100 companies.</div></div>
          <div class="summary-item"><div class="summary-label">Best Projects</div><div class="summary-value">Open Source Canvas Libraries, Portfolio Star Repositories.</div></div>
          <div class="summary-item"><div class="summary-label">Learning Resources</div><div class="summary-value">GitHub Docs, GitHub Learning Lab.</div></div>
          <div class="summary-item"><div class="summary-label">Current Skill Level</div><div class="summary-value">Mastery / Expert (98%)</div></div>
          <div class="summary-item"><div class="summary-label">Future Learning Goal</div><div class="summary-value">Building custom GitHub Actions runner actions and security automation bots.</div></div>
          <div class="summary-item"><div class="summary-label">Final Recommendation</div><div class="summary-value">Your digital resume as a developer. Keep your contribution matrix glowing green!</div></div>
        </div>
      </div>
    `
  },

  // 11. ALGORITHMS PLANET
  {
    id: 'algorithms',
    name: 'Algorithms Planet',
    category: 'Computer Science',
    radius: 41,
    orbitRadius: 1350,
    orbitSpeed: 0.0014,
    angle: 2.9,
    colorGradient: ['#ff00f0', '#990099', '#440044'],
    glowColor: '#ff00f0',
    ring: true,
    tagline: 'Sorting Animations, Binary Search, DFS/BFS & Dijkstra',
    icon: 'fas fa-project-diagram',
    renderType: 'algorithms',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-chart-bar" style="color:#ff00f0; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Interactive Sorting Visualizer</span>
        </div>
        <p>Algorithms solve complex computational problems efficiently. Explore live visual demonstrations of Bubble Sort, Quick Sort, Binary Search, Dijkstra Pathfinding, and Dynamic Programming.</p>
        <button class="action-btn" onclick="startSortVisualizer()"><i class="fas fa-play"></i> START SORTING ANIMATION</button>
        <div id="sort-bar-container" style="display:flex; align-items:flex-end; gap:4px; height:120px; background:#040918; padding:10px; border-radius:10px; margin-top:15px;"></div>
      </div>
    `
  },

  // 12. DATA STRUCTURES PLANET
  {
    id: 'datastructures',
    name: 'Data Structures Planet',
    category: 'Computer Science',
    radius: 40,
    orbitRadius: 1470,
    orbitSpeed: 0.0012,
    angle: 3.8,
    colorGradient: ['#00ffff', '#009999', '#004444'],
    glowColor: '#00ffff',
    ring: false,
    tagline: 'Array, Linked List, Stack, Queue, Tree, Heap, Hash Map & Graph',
    icon: 'fas fa-network-wired',
    renderType: 'datastructures',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-network-wired" style="color:#00ffff; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Data Matrix Structures</span>
        </div>
        <p>Data Structures organize computer memory efficiently for instantaneous lookup O(1) and logarithmic traversal O(log N). Interactive visualization of Stacks, Queues, Binary Search Trees, and Hash Maps.</p>
      </div>
    `
  },

  // 13. PROJECTS PLANET (SATELLITES)
  {
    id: 'projects',
    name: 'Projects Planet',
    category: 'Portfolio Showcase',
    radius: 45,
    orbitRadius: 1600,
    orbitSpeed: 0.0010,
    angle: 4.6,
    colorGradient: ['#ffd700', '#ff8800', '#aa4400'],
    glowColor: '#ffd700',
    ring: true,
    tagline: 'Orbital Satellites: Kishlay\'s Flagship Software Builds',
    icon: 'fas fa-rocket',
    renderType: 'satellite-hub',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-rocket" style="color:#ffd700; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Kishlay Singh's Project Fleet</span>
        </div>
        <p>Explore Kishlay's top engineering accomplishments floating as orbital satellites in the Knowledge Galaxy.</p>
      </div>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
        <div class="cyber-card" style="border-color:#00f3ff;">
          <h3 style="color:#00f3ff;">🛸 Knowledge Galaxy Portfolio</h3>
          <p style="font-size:0.85rem; margin:8px 0;">Ultra-futuristic 3D/2D Canvas universe web portfolio built with zero external JS libraries.</p>
          <div style="font-size:0.8rem; color:var(--text-gold);">Stack: Vanilla HTML5, CSS3, JS ES6, Web Audio API</div>
          <div style="margin-top:12px; display:flex; gap:10px;">
            <a href="#" class="action-btn" style="padding:6px 14px; font-size:0.75rem;">LIVE DEMO</a>
            <a href="https://github.com/kishlaysingh12" target="_blank" class="action-btn" style="padding:6px 14px; font-size:0.75rem; background:#333;">GITHUB</a>
          </div>
        </div>

        <div class="cyber-card" style="border-color:#b026ff;">
          <h3 style="color:#b026ff;">⚡ AI Quantum Code Inspector</h3>
          <p style="font-size:0.85rem; margin:8px 0;">Intelligent automated code quality inspector and AST syntax visualizer.</p>
          <div style="font-size:0.8rem; color:var(--text-gold);">Stack: Python, JavaScript, AST Parser, Cyberpunk UI</div>
          <div style="margin-top:12px; display:flex; gap:10px;">
            <a href="https://github.com/kishlaysingh12" target="_blank" class="action-btn" style="padding:6px 14px; font-size:0.75rem;">VIEW CODE</a>
          </div>
        </div>
      </div>
    `
  },

  // 14. CERTIFICATES PLANET
  {
    id: 'certificates',
    name: 'Certificates Planet',
    category: 'Credentials',
    radius: 35,
    orbitRadius: 1720,
    orbitSpeed: 0.0009,
    angle: 5.3,
    colorGradient: ['#00ffaa', '#00aa77', '#004422'],
    glowColor: '#00ffaa',
    ring: false,
    tagline: 'Holographic Credentials & Certified Skills Vault',
    icon: 'fas fa-certificate',
    renderType: 'holo-vault',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-award" style="color:#00ffaa; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Holographic Certifications Vault</span>
        </div>
        <p>Verified industry certifications in Full Stack Development, Data Structures, Algorithms, and Cloud Systems.</p>
      </div>
    `
  },

  // 15. EDUCATION PLANET
  {
    id: 'education',
    name: 'Education Planet',
    category: 'Background',
    radius: 38,
    orbitRadius: 1840,
    orbitSpeed: 0.0008,
    angle: 0.2,
    colorGradient: ['#3388ff', '#1144aa', '#001144'],
    glowColor: '#3388ff',
    ring: true,
    tagline: 'JECRC University - B.Tech Computer Science & Engineering',
    icon: 'fas fa-graduation-cap',
    renderType: 'academy',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-graduation-cap" style="color:#3388ff; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Academic Journey</span>
        </div>
        <div style="border-left:2px solid #3388ff; padding-left:16px; margin-top:10px;">
          <h3 style="color:#fff;">B.Tech in Computer Science & Engineering</h3>
          <div style="color:var(--cyan-glow); font-family:var(--font-title); font-size:0.9rem;">JECRC University</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">Roll / ID: kishlay.24bcon2567@jecrcu.edu.in</div>
          <p style="font-size:0.9rem; margin-top:8px;">Focused on Data Structures, Operating Systems, Computer Networks, Software Engineering, and Advanced Web Technologies.</p>
        </div>
      </div>
    `
  },

  // 16. ACHIEVEMENTS PLANET
  {
    id: 'achievements',
    name: 'Achievement Planet',
    category: 'Milestones',
    radius: 34,
    orbitRadius: 1950,
    orbitSpeed: 0.0007,
    angle: 1.0,
    colorGradient: ['#ffbb00', '#cc8800', '#664400'],
    glowColor: '#ffbb00',
    ring: false,
    tagline: 'Awards, Hackathon Victories & Badges',
    icon: 'fas fa-trophy',
    renderType: 'hall-of-fame',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-trophy" style="color:#ffbb00; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Galactic Milestones & Trophies</span>
        </div>
        <p>Key hackathon awards, coding competition recognitions, and technical milestones achieved by Kishlay Singh.</p>
      </div>
    `
  },

  // 17. CAREER GOALS PLANET
  {
    id: 'careergoals',
    name: 'Career Goals Planet',
    category: 'Future Horizon',
    radius: 37,
    orbitRadius: 2060,
    orbitSpeed: 0.0006,
    angle: 1.8,
    colorGradient: ['#ff0055', '#aa0033', '#440011'],
    glowColor: '#ff0055',
    ring: true,
    tagline: 'Roadmap 2026 ➔ 2027 ➔ 2028 ➔ 2029 ➔ 2030',
    icon: 'fas fa-bullseye',
    renderType: 'future-orbit',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-space-shuttle" style="color:#ff0055; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Vision 2026 - 2030 Roadmap</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:12px; border-left:2px solid #ff0055; padding-left:16px; margin-top:10px;">
          <div><strong style="color:#ff0055;">2026:</strong> Master Full Stack Architecture & 3D Web Graphics</div>
          <div><strong style="color:var(--cyan-glow);">2027:</strong> AI Systems Engineering & Distributed Cloud R&D</div>
          <div><strong style="color:var(--gold-sun);">2028:</strong> Senior Product Architect at Top Global Tech Company</div>
          <div><strong style="color:var(--matrix-green);">2029 - 2030:</strong> Lead Developer for Next-Gen Spatial Computing & Frontier AI</div>
        </div>
      </div>
    `
  },

  // 18. ABOUT ME PLANET
  {
    id: 'aboutme',
    name: 'About Me Planet',
    category: 'Pilot Station',
    radius: 43,
    orbitRadius: 2180,
    orbitSpeed: 0.0005,
    angle: 2.7,
    colorGradient: ['#00f3ff', '#b026ff', '#0b1026'],
    glowColor: '#00f3ff',
    ring: true,
    tagline: 'Commander Kishlay Singh: Mission, Vision & Philosophy',
    icon: 'fas fa-user-astronaut',
    renderType: 'commander-center',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-id-card" style="color:#00f3ff; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Pilot Profile: Kishlay Singh</span>
        </div>
        <p style="font-size:1.1rem; color:#fff;">Senior Creative Frontend Engineer, UI/UX Designer & Systems Architect.</p>
        <p style="margin-top:10px;">Driven by a passion for crafting hyper-interactive digital experiences, 3D spatial interfaces, clean scalable code, and future-forward web applications.</p>
      </div>

      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-compass" style="color:var(--gold-sun);"></i>
          <span class="cyber-card-title">Coding Philosophy & Mission</span>
        </div>
        <p><em>"Code should not merely function; it should awe, inspire, and elevate user human experience."</em></p>
      </div>
    `
  },

  // 19. CONTACT PLANET
  {
    id: 'contact',
    name: 'Contact Sub-Space Station',
    category: 'Communication',
    radius: 46,
    orbitRadius: 2300,
    orbitSpeed: 0.0004,
    angle: 3.5,
    colorGradient: ['#00f3ff', '#00ff66', '#003322'],
    glowColor: '#00f3ff',
    ring: true,
    tagline: 'Futuristic Communication Station for Kishlay Singh',
    icon: 'fas fa-satellite-dish',
    renderType: 'comm-station',
    contentHTML: `
      <div class="cyber-card" style="border-color:#00f3ff;">
        <div class="cyber-card-header">
          <i class="fas fa-satellite-dish" style="color:#00f3ff; font-size:1.8rem;"></i>
          <span class="cyber-card-title" style="font-size:1.4rem;">SUB-SPACE COMMUNICATION STATION</span>
        </div>
        <div style="font-size:1.2rem; color:#fff; font-family:var(--font-title); margin-bottom:12px;">COMMANDER KISHLAY SINGH</div>
        
        <div style="display:flex; flex-direction:column; gap:12px; margin-top:15px; font-size:1.05rem;">
          <div><i class="fab fa-instagram" style="color:#e1306c; width:24px;"></i> <strong>Instagram:</strong> <span style="color:var(--cyan-glow);">kxzlat_58</span></div>
          <div><i class="fab fa-linkedin" style="color:#0077b5; width:24px;"></i> <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/kishlaysingh12" target="_blank" style="color:var(--cyan-glow); text-decoration:none;">https://www.linkedin.com/in/kishlaysingh12</a></div>
          <div><i class="fas fa-envelope" style="color:#ffdd00; width:24px;"></i> <strong>Email:</strong> <span style="color:var(--cyan-glow);">kishlay.24bcon2567@jecrcu.edu.in</span></div>
          <div><i class="fas fa-phone-alt" style="color:#00ff66; width:24px;"></i> <strong>Phone:</strong> <span style="color:var(--cyan-glow);">6205189816</span></div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:24px;">
          <a href="https://www.linkedin.com/in/kishlaysingh12" target="_blank" class="action-btn"><i class="fab fa-linkedin"></i> OPEN LINKEDIN</a>
          <a href="https://instagram.com/kxzlat_58" target="_blank" class="action-btn" style="background:linear-gradient(135deg, #e1306c, #fd1d1d);"><i class="fab fa-instagram"></i> OPEN INSTAGRAM</a>
          <a href="mailto:kishlay.24bcon2567@jecrcu.edu.in" class="action-btn" style="background:linear-gradient(135deg, #ffaa00, #ff5500);"><i class="fas fa-envelope"></i> SEND EMAIL</a>
          <a href="tel:6205189816" class="action-btn" style="background:linear-gradient(135deg, #00ff66, #00aa44); color:#000;"><i class="fas fa-phone-alt"></i> CALL</a>
          <button class="action-btn" style="background:#222;" onclick="copyToClipboard('kishlay.24bcon2567@jecrcu.edu.in', 'Email copied to clipboard!')"><i class="fas fa-copy"></i> COPY EMAIL</button>
          <button class="action-btn" style="background:#222;" onclick="copyToClipboard('6205189816', 'Phone copied to clipboard!')"><i class="fas fa-copy"></i> COPY PHONE</button>
        </div>
      </div>
    `
  },

  // 20. VS CODE PLANET
  {
    id: 'vscode',
    name: 'VS Code Planet',
    category: 'Development Environment',
    radius: 35,
    orbitRadius: 2420,
    orbitSpeed: 0.00035,
    angle: 4.4,
    colorGradient: ['#007acc', '#005599', '#002244'],
    glowColor: '#007acc',
    ring: false,
    tagline: 'Developer Workstation & Command Palette',
    icon: 'fas fa-code',
    renderType: 'editor',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fas fa-code" style="color:#007acc; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Visual Studio Code IDE Station</span>
        </div>
        <p>Kishlay's primary Integrated Development Environment configured with custom extensions, shortcuts, and dark cyberpunk themes for maximum coding velocity.</p>
      </div>
    `
  },

  // 21. LINUX PLANET
  {
    id: 'linux',
    name: 'Linux Planet',
    category: 'Operating System',
    radius: 36,
    orbitRadius: 2540,
    orbitSpeed: 0.0003,
    angle: 5.2,
    colorGradient: ['#ffcc00', '#dd9900', '#443300'],
    glowColor: '#ffcc00',
    ring: true,
    tagline: 'Terminal Station: Bash Shell, Grep & Systems Administration',
    icon: 'fab fa-linux',
    renderType: 'terminal-world',
    contentHTML: `
      <div class="cyber-card">
        <div class="cyber-card-header">
          <i class="fab fa-linux" style="color:#ffcc00; font-size:1.5rem;"></i>
          <span class="cyber-card-title">Linux Command Line Environment</span>
        </div>
        <p>Linux powers global cloud infrastructure. Terminal commands, bash scripting, permission management (chmod/chown), and process monitoring (top/htop).</p>
      </div>
    `
  }
];

// Helper to Copy to Clipboard
function copyToClipboard(text, successMsg) {
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg, 'success');
  }).catch(() => {
    showToast('Failed to copy', 'error');
  });
}

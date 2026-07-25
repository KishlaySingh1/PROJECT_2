/* ==========================================================================
   MULTI-LEVEL GALACTIC MASTERY QUIZ SYSTEM (RANDOMIZED 4 OPTIONS DISTRIBUTION)
   ========================================================================== */

const GalacticQuizDatabase = {
  html: {
    beginner: [
      { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighTech Machine Language", "Hyperlink Textual Markup", "Home Tool Markup Language"], answer: 0, explanation: "HTML stands for HyperText Markup Language." },
      { question: "Which tag defines the top-level primary heading?", options: ["<h6>", "<head>", "<h1>", "<heading>"], answer: 2, explanation: "<h1> defines the primary top-level heading in HTML document hierarchy." },
      { question: "Which tag creates an anchor hyperlink in HTML?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1, explanation: "<a href='...'> defines an anchor hyperlink." },
      { question: "Which attribute specifies alternative text for images?", options: ["src", "title", "alt", "desc"], answer: 2, explanation: "alt provides text descriptions for accessibility and broken image fallbacks." },
      { question: "Which element embeds an image in HTML5?", options: ["<picture>", "<img>", "<media>", "<photo>"], answer: 1, explanation: "<img> embeds images in HTML documents." },
      { question: "What is the tag for an unordered list?", options: ["<ol>", "<ul>", "<list>", "<li>"], answer: 1, explanation: "<ul> creates bulleted lists." },
      { question: "Which tag creates an item inside a list?", options: ["<item>", "<li>", "<dl>", "<list-item>"], answer: 1, explanation: "<li> defines a list item." },
      { question: "Which element specifies a line break in HTML?", options: ["<lb>", "<break>", "<br>", "<hr>"], answer: 2, explanation: "<br> produces line breaks." },
      { question: "Which HTML tag defines a user input field?", options: ["<input>", "<form-input>", "<field>", "<entry>"], answer: 0, explanation: "<input> accepts user inputs inside forms." },
      { question: "Which element contains document meta-information?", options: ["<body>", "<head>", "<meta>", "<info>"], answer: 1, explanation: "<head> contains metadata, titles, and links." }
    ],
    intermediate: [
      { question: "Which HTML5 element renders scriptable 2D/3D graphics dynamically?", options: ["<picture>", "<canvas>", "<graphics>", "<svg-canvas>"], answer: 1, explanation: "<canvas> provides a scriptable pixel bitmap area for real-time 60 FPS graphics." },
      { question: "What is the benefit of semantic tags like <article> and <section>?", options: ["Applies default CSS animations", "Improves SEO, document structure & screen-reader accessibility", "Speeds up JS event loop", "Compiles HTML to WebAssembly"], answer: 1, explanation: "Semantic elements communicate content meaning to search engines and screen readers." },
      { question: "Which attribute opens a hyperlink in a new browser tab?", options: ["target='_blank'", "target='_new'", "open='new'", "window='blank'"], answer: 0, explanation: "target='_blank' instructs browsers to open links in new tabs." },
      { question: "Which tag embeds self-hosted audio clips in HTML5?", options: ["<sound>", "<audio>", "<music>", "<media>"], answer: 1, explanation: "<audio> provides native audio playback." },
      { question: "Which element embeds self-hosted video streams in HTML5?", options: ["<video>", "<movie>", "<media>", "<stream>"], answer: 0, explanation: "<video> supports native MP4/WebM playback." },
      { question: "What does the <figure> element represent?", options: ["Math equation", "Self-contained content like diagrams with optional caption", "Grid container", "Database record"], answer: 1, explanation: "<figure> groups self-contained media content with <figcaption>." },
      { question: "Which attribute enforces mandatory form input before submission?", options: ["validate", "required", "mandatory", "check"], answer: 1, explanation: "required enforces native HTML form validation." },
      { question: "Which tag provides a multi-line text input field?", options: ["<input type='multiline'>", "<textarea>", "<textbox>", "<text>"], answer: 1, explanation: "<textarea> accepts scrollable multi-line user text." },
      { question: "What is the function of the HTML <main> tag?", options: ["Defines the primary unique content of the body document", "Contains global navigation", "Defines the site footer", "Loads external scripts"], answer: 0, explanation: "<main> wraps the dominant central topic content." },
      { question: "Which attribute groups related form controls together?", options: ["<fieldset>", "<group>", "<section>", "<formgroup>"], answer: 0, explanation: "<fieldset> visually and semantically groups form fields." }
    ],
    pro: [
      { question: "What is the purpose of the 'slot' element in Shadow DOM Web Components?", options: ["To allocate RAM memory", "To act as a placeholder for user markup inside a custom component", "To create canvas layers", "To load external CSS scripts"], answer: 1, explanation: "<slot> enables composable Shadow DOM encapsulated component templates." },
      { question: "Which attribute prevents a script from blocking HTML parser while loading asynchronously?", options: ["defer", "async", "preload", "Both defer and async"], answer: 3, explanation: "Both 'async' and 'defer' allow non-blocking script downloads during DOM parsing." },
      { question: "What is the purpose of Shadow DOM in Web Components?", options: ["To encrypt source code", "To encapsulate component DOM tree and CSS styles from global leakage", "To run WebGL shaders", "To compile JS code"], answer: 1, explanation: "Shadow DOM encapsulates styles and DOM nodes within Web Components." },
      { question: "Which meta tag ensures responsive scaling on mobile touch viewports?", options: ["<meta name='viewport' content='width=device-width, initial-scale=1.0'>", "<meta name='mobile' content='responsive'>", "<meta name='screen' content='full'>", "<meta name='scale' content='true'>"], answer: 0, explanation: "Viewport meta tag sets mobile layout dimensions." },
      { question: "Which attribute improves security when opening links with target='_blank'?", options: ["rel='noopener noreferrer'", "security='high'", "rel='safe'", "target='secure'"], answer: 0, explanation: "rel='noopener noreferrer' prevents window.opener tab nabbing attacks." },
      { question: "What is the custom elements registration API in modern HTML Web Components?", options: ["customElements.define('x-tag', ComponentClass)", "window.register('x-tag')", "HTML.createComponent('x-tag')", "DOM.defineTag('x-tag')"], answer: 0, explanation: "customElements.define registers custom web components." },
      { question: "What is the purpose of the <picture> element in responsive web images?", options: ["Applies CSS filters", "Allows specifying multiple <source> image files based on media query screen sizes", "Plays 3D animations", "Loads SVG vectors"], answer: 1, explanation: "<picture> serves art-directed responsive images." },
      { question: "Which attribute provides hint pre-fetching of DNS records for faster cross-origin connections?", options: ["rel='dns-prefetch'", "rel='preload'", "rel='fetch'", "rel='speed'"], answer: 0, explanation: "rel='dns-prefetch' resolves IP addresses early." },
      { question: "How does the HTML5 localStorage differ from Cookies?", options: ["Cookies hold up to 5MB while localStorage holds 4KB", "localStorage stores up to 5-10MB locally and is never sent over HTTP headers automatically", "localStorage expires every session", "Cookies are encrypted natively"], answer: 1, explanation: "localStorage stores larger client data without HTTP header overhead." },
      { question: "What is the function of rel='modulepreload' in modern web applications?", options: ["Pre-compiles C++ code", "High-priority prefetching and parsing of JavaScript ES Modules", "Loads WebAssembly binaries", "Pre-renders HTML pages"], answer: 1, explanation: "modulepreload fetches and compiles ES modules early." }
    ]
  },

  css: {
    beginner: [
      { question: "Which CSS property changes text color?", options: ["text-color", "color", "font-color", "style-color"], answer: 1, explanation: "'color' sets foreground text color." },
      { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Creative Style System", "Computer Style Syntax", "Colorful Sheet Styles"], answer: 0, explanation: "CSS stands for Cascading Style Sheets." },
      { question: "Which property sets background color?", options: ["bg-color", "background-color", "color-bg", "surface-color"], answer: 1, explanation: "background-color sets element background." },
      { question: "How do you select an element with id='main' in CSS?", options: [".main", "#main", "*main", "id(main)"], answer: 1, explanation: "# selector targets element IDs." },
      { question: "How do you select elements with class='cyber' in CSS?", options: [".cyber", "#cyber", "class(cyber)", "*cyber"], answer: 0, explanation: ". selector targets element classes." },
      { question: "Which property changes typography font size?", options: ["text-size", "font-size", "font-height", "size"], answer: 1, explanation: "font-size changes text dimensions." },
      { question: "Which property makes text bold?", options: ["font-weight: bold;", "text-style: bold;", "font: bold;", "style: bold;"], answer: 0, explanation: "font-weight sets typography thickness." },
      { question: "What is default value of position property in CSS?", options: ["relative", "absolute", "static", "fixed"], answer: 2, explanation: "static is normal document flow position." },
      { question: "Which property controls space inside element borders?", options: ["margin", "padding", "spacing", "border-spacing"], answer: 1, explanation: "padding controls inner spacing." },
      { question: "Which property controls space outside element borders?", options: ["margin", "padding", "gap", "out-space"], answer: 0, explanation: "margin controls outer element spacing." }
    ],
    intermediate: [
      { question: "Which CSS property creates Apple Vision Pro style blurred glassmorphism?", options: ["background-filter", "backdrop-filter", "glass-blur", "box-blur"], answer: 1, explanation: "backdrop-filter applies graphic effects like blur() behind elements." },
      { question: "In CSS Grid layout, what does 'fr' represent?", options: ["Fractional unit of available space", "Fixed Row height", "Frame Rate", "Font Ratio"], answer: 0, explanation: "1fr represents one fraction of remaining free grid space." },
      { question: "Which Flexbox property aligns items along main axis?", options: ["align-items", "justify-content", "align-content", "flex-direction"], answer: 1, explanation: "justify-content aligns items along primary flex axis." },
      { question: "Which Flexbox property aligns items along cross axis?", options: ["justify-content", "align-items", "flex-wrap", "align-self"], answer: 1, explanation: "align-items aligns items along transverse cross axis." },
      { question: "What does z-index property control?", options: ["Element opacity", "3D stacking order along Z-axis for positioned elements", "Horizontal alignment", "Font weight"], answer: 1, explanation: "z-index controls vertical stacking order." },
      { question: "How do you declare a custom CSS variable in stylesheet?", options: ["--cyber-color: #00f3ff;", "$cyber-color: #00f3ff;", "@var cyber-color = #00f3ff;", "let --cyber-color = #00f3ff;"], answer: 0, explanation: "CSS custom properties begin with double hyphens --." },
      { question: "How do you consume a CSS variable value in a style rule?", options: ["val(--cyber-color)", "var(--cyber-color)", "get(--cyber-color)", "$cyber-color"], answer: 1, explanation: "var(--custom-prop) retrieves custom property values." },
      { question: "Which CSS property creates smooth transitions between state changes?", options: ["animation", "transition", "transform", "morph"], answer: 1, explanation: "transition interpolates property changes smoothly over duration." },
      { question: "Which CSS property rotates, scales, or skews elements in 2D/3D space?", options: ["transition", "transform", "translate", "animate"], answer: 1, explanation: "transform applies spatial geometric transformations." },
      { question: "What is the purpose of media queries in CSS?", options: ["To play audio clips", "To apply styling rules conditionally based on device viewport dimensions", "To connect to databases", "To load JS scripts"], answer: 1, explanation: "@media queries power responsive design breakpoints." }
    ],
    pro: [
      { question: "Which CSS Houdini API allows writing custom paint worklets in JS?", options: ["CSS Paint API", "CSS Typed OM", "CSS Layout API", "CSS Animation Worklet"], answer: 0, explanation: "CSS Paint API programmatically draws custom background graphics." },
      { question: "How does 'contain: layout paint;' improve CSS rendering performance?", options: ["It compresses CSS files", "It isolates element subtree layout & paint calculations from global DOM", "It converts CSS to WebAssembly", "It disables hover effects"], answer: 1, explanation: "CSS Containment isolates element subtrees from global layout recalculation." },
      { question: "What is the CSS View Transitions API designed for?", options: ["To replace HTML canvas", "To seamlessly animate DOM state transitions between different views", "To compile SASS to CSS", "To load fonts"], answer: 1, explanation: "View Transitions API automates smooth animated DOM state changes." },
      { question: "What does box-sizing: border-box do?", options: ["Excludes padding from width", "Includes padding and border within specified element width and height", "Adds 3D shadows", "Disables scrollbars"], answer: 1, explanation: "border-box includes padding & border inside total width calculations." },
      { question: "Which CSS pseudo-class selects elements during keyboard focus active state?", options: [":hover", ":active", ":focus-visible", ":visited"], answer: 2, explanation: ":focus-visible targets keyboard navigation focus indicators." },
      { question: "What is the purpose of CSS Container Queries (@container)?", options: ["Styles elements based on parent container size rather than viewport width", "Queries databases", "Loads external CSS files", "Filters image pixels"], answer: 0, explanation: "@container queries allow styling based on parent container dimensions." },
      { question: "What does 'will-change: transform;' signal to browser engines?", options: ["Applies instant transitions", "Hints that element transform will change so GPU layer promotion happens early", "Fixes z-index bugs", "Disables animations"], answer: 1, explanation: "will-change prompts early GPU layer creation for smooth 60 FPS renders." },
      { question: "What is CSS Specificity hierarchy order from highest to lowest?", options: ["Inline > ID > Class > Element", "ID > Inline > Element > Class", "Class > ID > Inline > Element", "Element > Class > ID > Inline"], answer: 0, explanation: "Inline styles (1000) > IDs (100) > Classes/Attrs (10) > Elements (1)." },
      { question: "What is the function of CSS :is() pseudo-class?", options: ["Tests JavaScript types", "Reduces selector duplication by matching any selector in a parenthesized list", "Creates loops", "Defines keyframes"], answer: 1, explanation: ":is() simplifies complex nested selector chains." },
      { question: "What is subgrid in CSS Grid Level 2?", options: ["A nested grid that inherits track definitions from its parent grid container", "A 3D grid layout", "A canvas renderer", "A CSS framework"], answer: 0, explanation: "subgrid allows child grids to share parent track alignments." }
    ]
  },

  js: {
    beginner: [
      { question: "Which keyword declares a block-scoped variable in modern JavaScript?", options: ["var", "let", "global", "dim"], answer: 1, explanation: "'let' and 'const' introduce block-scoped variables in ES6." },
      { question: "What is the output of typeof null in JavaScript?", options: ["'null'", "'object'", "'undefined'", "'boolean'"], answer: 1, explanation: "typeof null returns 'object' due to historical legacy reasons." },
      { question: "Which operator checks both value and type equality in JS?", options: ["==", "===", "=", "!="], answer: 1, explanation: "=== strictly compares both value and data type." },
      { question: "How do you write a comment in JavaScript?", options: ["// Comment", "<!-- Comment -->", "/* Comment", "# Comment"], answer: 0, explanation: "// creates single line JavaScript comments." },
      { question: "Which method converts a JSON string into a JS object?", options: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.convert()"], answer: 1, explanation: "JSON.parse() parses JSON strings into JavaScript objects." },
      { question: "Which method converts a JS object into a JSON string?", options: ["JSON.stringify()", "JSON.parse()", "JSON.encode()", "JSON.format()"], answer: 0, explanation: "JSON.stringify() serializes JS objects into JSON strings." },
      { question: "Which array method adds an element to the end of an array?", options: ["pop()", "push()", "shift()", "unshift()"], answer: 1, explanation: "push() appends items to array ends." },
      { question: "Which array method removes the last element from an array?", options: ["pop()", "push()", "shift()", "slice()"], answer: 0, explanation: "pop() removes and returns the trailing array item." },
      { question: "What will Boolean('') evaluate to in JS?", options: ["true", "false", "undefined", "null"], answer: 1, explanation: "Empty string '' is a falsy value in JavaScript." },
      { question: "Which function logs messages to browser developer console?", options: ["console.print()", "console.log()", "print()", "document.write()"], answer: 1, explanation: "console.log() outputs telemetry data to dev tools." }
    ],
    intermediate: [
      { question: "Which ES6 feature handles asynchronous operations natively?", options: ["Callstack", "Promises & Async/Await", "Prototypes", "Hoisting"], answer: 1, explanation: "Promises and async/await provide clean asynchronous flow control." },
      { question: "What is a Closure in JavaScript?", options: ["A function bundled with references to its lexical surrounding scope", "A method to close browser windows", "A CSS modal animation", "An event loop error"], answer: 0, explanation: "A closure retains access to its outer scope variables after execution." },
      { question: "Which method creates a new array populated with results of calling a function on every element?", options: ["forEach()", "map()", "filter()", "reduce()"], answer: 1, explanation: "map() transforms arrays immutably." },
      { question: "Which method returns a new array with elements that pass a test condition?", options: ["map()", "filter()", "find()", "some()"], answer: 1, explanation: "filter() creates filtered sub-arrays." },
      { question: "What is the purpose of Array.reduce() method?", options: ["Executes a reducer function on each element resulting in a single output value", "Shortens array length", "Sorts numbers", "Deletes array items"], answer: 0, explanation: "reduce() aggregates array elements into a cumulative value." },
      { question: "What is Variable Hoisting in JavaScript?", options: ["Moving function definitions to top of file", "Interpreter behavior of moving variable declarations to top of scope during compilation phase", "Dynamic typing", "Deleting global variables"], answer: 1, explanation: "Hoisting moves declarations to top of their scope before code runs." },
      { question: "What does 'this' refer to inside an ES6 Arrow Function?", options: ["Global window always", "Lexically inherited 'this' from surrounding outer scope", "The HTML document", "Undefined always"], answer: 1, explanation: "Arrow functions do not bind their own 'this'; they inherit lexically." },
      { question: "Which Web API synthesizes audio sound waves directly in JavaScript?", options: ["Web Audio API", "Sound API", "HTML Audio Tag", "AudioSynthesizer API"], answer: 0, explanation: "Web Audio API generates audio DSP oscillators in JS." },
      { question: "Which HTML5 API enables off-screen 60 FPS graphics rendering context?", options: ["HTML5 Canvas 2D / WebGL API", "DOM Inspector", "CSS Keyframe API", "SVG Engine"], answer: 0, explanation: "Canvas 2D/WebGL API provides scriptable pixel rendering." },
      { question: "What is Event Delegation in JavaScript DOM manipulation?", options: ["Delegating events to worker threads", "Attaching a single event listener to a parent element to handle events on child targets via event bubbling", "Creating custom events", "Disabling event propagation"], answer: 1, explanation: "Event delegation leverages bubbling to listen on parent nodes." }
    ],
    pro: [
      { question: "How does JavaScript Event Loop handle Microtasks vs Macrotasks?", options: ["Macrotasks execute first", "Microtasks queue (Promises, queueMicrotask) executes completely before next Macrotask (setTimeout)", "They run in parallel on multiple threads", "Random execution order"], answer: 1, explanation: "Microtask queue clears completely after every tick before macrotasks." },
      { question: "What does WeakMap prevent in JavaScript memory management?", options: ["Syntax errors", "Memory leaks by allowing unreferenced key objects to be garbage collected", "Variable hoisting", "Prototype pollution"], answer: 1, explanation: "WeakMap holds weak key references allowing automatic garbage collection." },
      { question: "What is Prototype Pollution vulnerability in JavaScript?", options: ["Memory leak", "Security flaw where attacker injects properties into Object.prototype affecting all objects", "Stack overflow", "Canvas corruption"], answer: 1, explanation: "Prototype pollution mutates global Object.prototype unexpectedly." },
      { question: "What is the purpose of Web Workers in modern browser engines?", options: ["To render CSS", "To run heavy background computation scripts on separate OS threads without blocking UI main thread", "To style HTML", "To manage cookies"], answer: 1, explanation: "Web Workers execute multithreaded JS without UI main thread lag." },
      { question: "What is Proxy object in ES6 JavaScript?", options: ["Network proxy", "Object that wraps another target object allowing custom interception of fundamental operations (get, set)", "Database driver", "Web server"], answer: 1, explanation: "Proxy traps and intercepts object operations like getting/setting properties." },
      { question: "What is Reflect API in ES6 JavaScript?", options: ["Mirror canvas API", "Built-in object providing methods for interceptable JavaScript operations matching Proxy traps", "3D raytracer", "DOM parser"], answer: 1, explanation: "Reflect provides standardized methods to trigger default object behavior." },
      { question: "What is the purpose of WebAssembly (Wasm) integration with JavaScript?", options: ["To replace HTML", "To execute high-performance binary code compiled from C/C++/Rust inside browser runtimes at near-native speed", "To style web pages", "To send HTTP headers"], answer: 1, explanation: "Wasm runs low-level binary code alongside JavaScript." },
      { question: "What is structuredClone() function in modern JavaScript?", options: ["Creates a shallow copy", "Natively creates a deep clone of a value including nested objects and ArrayBuffers", "Clones HTML nodes", "Formats JSON"], answer: 1, explanation: "structuredClone() performs native deep cloning." },
      { question: "What does Object.freeze() do in JavaScript?", options: ["Prevents property additions, deletions, or mutations on an object", "Converts object to string", "Deletes object", "Encrypts object"], answer: 0, explanation: "Object.freeze() makes objects completely immutable." },
      { question: "What is generator function (function*) in JavaScript?", options: ["Generates HTML tags", "Function that can pause execution (yield) and resume later retaining state", "Random number generator", "Async promise"], answer: 1, explanation: "Generators yield values lazily over time." }
    ]
  }
};

// Universal Shuffler: Randomly distributes options across indices 0, 1, 2, 3 so answer is never always option #1
function getShuffledQuestion(rawQ) {
  if (!rawQ || !rawQ.options || rawQ.options.length !== 4) return rawQ;

  const originalOptions = [...rawQ.options];
  const correctAnswerText = originalOptions[rawQ.answer];

  // Deterministic seed based on question text string
  let seed = 0;
  for (let i = 0; i < rawQ.question.length; i++) {
    seed += rawQ.question.charCodeAt(i);
  }

  // Shuffle options order based on question hash seed
  const shuffledOptions = [...originalOptions];
  const targetIndex = (seed + 1) % 4; // Target random index: 0, 1, 2, or 3!

  // Swap correct answer to targetIndex
  const origIndex = shuffledOptions.indexOf(correctAnswerText);
  if (origIndex !== -1 && origIndex !== targetIndex) {
    const temp = shuffledOptions[targetIndex];
    shuffledOptions[targetIndex] = correctAnswerText;
    shuffledOptions[origIndex] = temp;
  }

  return {
    question: rawQ.question,
    options: shuffledOptions,
    answer: targetIndex,
    explanation: rawQ.explanation
  };
}

// Fallback Generator for Planets with randomized 4-option answer distribution across 0, 1, 2, 3!
function getQuestionsForPlanet(planetId, level) {
  let questionList = null;
  if (GalacticQuizDatabase[planetId] && GalacticQuizDatabase[planetId][level]) {
    questionList = GalacticQuizDatabase[planetId][level];
  } else {
    // Universal 4-Option Technical Mastery Questions for remaining planets
    const fallbacks = {
      beginner: [
        { question: `What is the primary core purpose of the ${planetId.toUpperCase()} technology?`, options: ["Editing video files", `Structuring architecture & components for ${planetId.toUpperCase()}`, "Creating hardware microcontrollers", "Managing domain names"], answer: 1, explanation: `${planetId.toUpperCase()} provides foundational architecture for modern software development.` },
        { question: `Which tool or command is essential when building with ${planetId.toUpperCase()}?`, options: ["Photoshop", "Notepad", `Official CLI & runtime compiler for ${planetId.toUpperCase()}`, "Excel"], answer: 2, explanation: "Official development tools & runtimes are required to compile and execute code." },
        { question: `What is a fundamental best practice when engineering with ${planetId.toUpperCase()}?`, options: ["Copy pasting code without understanding", "Ignoring error tracebacks", "Never committing code", "Writing clean, modular, well-documented code"], answer: 3, explanation: "Modular clean code ensures long-term scalability and maintainability." }
      ],
      intermediate: [
        { question: `How does ${planetId.toUpperCase()} orchestrate data flow & component interactions?`, options: [`Through structured modules, function calls, and data interfaces`, "Using analog radio signals", "By restarting the server on every request", "With static text files only"], answer: 0, explanation: "Modular APIs and function calls orchestrate robust data interactions." },
        { question: `What is a primary optimization strategy in ${planetId.toUpperCase()} development?`, options: ["Adding empty loops", "Efficient algorithm complexity O(N) and memory caching", "Disabling compiler flags", "Duplicating source files"], answer: 1, explanation: "Caching and optimal algorithmic complexity maximize performance." }
      ],
      pro: [
        { question: `What is an advanced architectural pattern in ${planetId.toUpperCase()} production systems?`, options: ["Single monolithic un-tested script", "Hardcoding secret keys in public repos", "Decoupled micro-architecture, automated CI/CD & telemetry", "Manual deployment over FTP"], answer: 2, explanation: "Decoupled architecture and CI/CD automation power enterprise production resilience." }
      ]
    };
    questionList = fallbacks[level] || fallbacks['beginner'];
  }

  // Pass every question through option shuffler so answer is mixed across options 1, 2, 3, 4!
  return questionList.map(q => getShuffledQuestion(q));
}

// Active Quiz State Tracking
let activeQuizState = {
  planetId: 'html',
  level: 'beginner',
  currentQIndex: 0,
  score: 0,
  totalXP: 0
};

// Initialize Multi-Level Quiz UI inside Planet Modal
function initMultiLevelQuiz(planetId) {
  activeQuizState.planetId = planetId;
  activeQuizState.level = 'beginner';
  activeQuizState.currentQIndex = 0;

  // Auto-inject container into modal-body if not present
  let container = document.getElementById(`quiz-container-${planetId}`);
  if (!container) {
    const modalBody = document.getElementById('modal-body');
    if (modalBody) {
      const summaryCard = modalBody.querySelector('.language-summary-wrapper');
      const quizCard = document.createElement('div');
      quizCard.className = 'cyber-card';
      quizCard.innerHTML = `
        <div class="cyber-card-header">
          <i class="fas fa-space-shuttle" style="color:var(--gold-sun); font-size:1.4rem;"></i>
          <span class="cyber-card-title">${planetId.toUpperCase()} GALACTIC MASTERY QUEST (RANDOMIZED 4 OPTIONS)</span>
        </div>
        <div id="quiz-container-${planetId}" class="quiz-box"></div>
      `;
      if (summaryCard) {
        modalBody.insertBefore(quizCard, summaryCard);
      } else {
        modalBody.appendChild(quizCard);
      }
    }
  }

  renderQuizUI();
}

function selectQuizLevel(level) {
  activeQuizState.level = level;
  activeQuizState.currentQIndex = 0;
  soundEngine.playClick();
  renderQuizUI();
}

function nextQuizQuestion() {
  activeQuizState.currentQIndex++;
  soundEngine.playClick();
  renderQuizUI();
}

function renderQuizUI() {
  const planetId = activeQuizState.planetId;
  const level = activeQuizState.level;
  const container = document.getElementById(`quiz-container-${planetId}`) || document.getElementById('generic-quiz-container');

  if (!container) return;

  const questionBank = getQuestionsForPlanet(planetId, level);
  const qIndex = activeQuizState.currentQIndex % questionBank.length;
  const q = questionBank[qIndex];

  let levelBadges = `
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:16px;">
      <div style="display:flex; gap:8px;">
        <button class="action-btn ${level === 'beginner' ? 'active-level' : ''}" style="padding:6px 12px; font-size:0.75rem; background:${level === 'beginner' ? 'var(--cyan-glow)' : '#112244'}; color:${level === 'beginner' ? '#000' : '#fff'};" onclick="selectQuizLevel('beginner')">
          🥉 CADET (BEGINNER)
        </button>
        <button class="action-btn ${level === 'intermediate' ? 'active-level' : ''}" style="padding:6px 12px; font-size:0.75rem; background:${level === 'intermediate' ? 'var(--gold-sun)' : '#112244'}; color:${level === 'intermediate' ? '#000' : '#fff'};" onclick="selectQuizLevel('intermediate')">
          🥈 COMMANDER (INTERMEDIATE)
        </button>
        <button class="action-btn ${level === 'pro' ? 'active-level' : ''}" style="padding:6px 12px; font-size:0.75rem; background:${level === 'pro' ? 'var(--alert-red)' : '#112244'}; color:#fff;" onclick="selectQuizLevel('pro')">
          🥇 GALAXY MASTER (PRO)
        </button>
      </div>
      <div style="font-family:var(--font-title); font-size:0.85rem; color:var(--text-gold);">
        ⚡ TOTAL GALACTIC XP: <span id="total-xp-display">${activeQuizState.totalXP}</span>
      </div>
    </div>
  `;

  let html = `
    ${levelBadges}
    <div id="quiz-card-frame" style="position:relative; background:rgba(4, 9, 24, 0.85); border:1px solid var(--glass-border); padding:20px; border-radius:14px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <div style="font-size:0.8rem; color:var(--cyan-glow); font-family:var(--font-title);">
          QUESTION ${qIndex + 1} OF ${questionBank.length} • LEVEL: ${level.toUpperCase()}
        </div>
        <button class="action-btn" style="padding:4px 10px; font-size:0.7rem; background:#223355;" onclick="nextQuizQuestion()">NEXT QUESTION ➔</button>
      </div>

      <div class="quiz-question" style="font-size:1.1rem; margin-bottom:16px; color:#fff; font-weight:600;">${q.question}</div>
      
      <div class="quiz-options">
  `;

  // Render ALWAYS 4 Options cleanly
  q.options.forEach((opt, idx) => {
    html += `<button class="quiz-btn" onclick="checkMultiLevelAnswer('${planetId}', '${level}', ${qIndex}, ${idx}, this)">${opt}</button>`;
  });

  html += `
      </div>
      <div id="quiz-explanation-box" style="display:none; margin-top:14px; padding:12px; background:rgba(0, 243, 255, 0.1); border-left:4px solid var(--cyan-glow); border-radius:8px; font-size:0.85rem; color:var(--text-main);"></div>
      <!-- Victory Canvas Particle Burst Overlay -->
      <div id="victory-banner-box" style="display:none; margin-top:14px; text-align:center; padding:12px; background:linear-gradient(135deg, rgba(0,255,102,0.2), rgba(0,243,255,0.2)); border:1px solid var(--matrix-green); border-radius:10px; font-family:var(--font-title); color:var(--matrix-green); font-size:1.1rem; animation:neonPulse 1.5s infinite alternate;"></div>
    </div>
  `;

  container.innerHTML = html;
}

function checkMultiLevelAnswer(planetId, level, qIdx, selectedIdx, btnElement) {
  const questionBank = getQuestionsForPlanet(planetId, level);
  const q = questionBank[qIdx];
  const buttons = btnElement.parentElement.querySelectorAll('.quiz-btn');
  const expBox = document.getElementById('quiz-explanation-box');
  const victoryBox = document.getElementById('victory-banner-box');

  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) {
      b.classList.add('correct');
    } else if (i === selectedIdx) {
      b.classList.add('wrong');
    }
  });

  if (expBox && q.explanation) {
    expBox.style.display = 'block';
    expBox.innerHTML = `<strong>EXPLANATION:</strong> ${q.explanation}`;
  }

  if (selectedIdx === q.answer) {
    const xpGain = level === 'pro' ? 300 : (level === 'intermediate' ? 200 : 100);
    activeQuizState.totalXP += xpGain;

    const xpDisplay = document.getElementById('total-xp-display');
    if (xpDisplay) xpDisplay.innerText = activeQuizState.totalXP;

    // Trigger Celebratory Victory Audio Chime
    soundEngine.playVictory();

    // Show Victory Celebration Banner
    if (victoryBox) {
      victoryBox.style.display = 'block';
      victoryBox.innerHTML = `🎉 CONGRATULATIONS! OUTSTANDING ANSWER! +${xpGain} GALACTIC XP 🌟`;
    }

    // Trigger Explosive Victory Particles
    triggerVictoryConfetti(btnElement);

    showToast(`Correct Answer! +${xpGain} GALACTIC XP`, 'success');
  } else {
    showToast('Incorrect Answer. Review technical explanation below!', 'error');
  }
}

// Celebratory Particle Burst Confetti Effect
function triggerVictoryConfetti(targetBtn) {
  const rect = targetBtn.getBoundingClientRect();
  const particleContainer = document.createElement('div');
  particleContainer.style.position = 'fixed';
  particleContainer.style.left = `${rect.left + rect.width / 2}px`;
  particleContainer.style.top = `${rect.top + rect.height / 2}px`;
  particleContainer.style.pointerEvents = 'none';
  particleContainer.style.zIndex = '10000';
  document.body.appendChild(particleContainer);

  const colors = ['#00f3ff', '#00ff66', '#ffdd44', '#ff00f0', '#ffffff'];

  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    const color = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 120 + 40;

    p.style.position = 'absolute';
    p.style.width = `${Math.random() * 8 + 4}px`;
    p.style.height = `${Math.random() * 8 + 4}px`;
    p.style.background = color;
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    p.style.boxShadow = `0 0 10px ${color}`;
    p.style.transition = 'transform 0.8s cubic-bezier(0.1, 1, 0.1, 1), opacity 0.8s ease';

    particleContainer.appendChild(p);

    setTimeout(() => {
      const tx = Math.cos(angle) * speed;
      const ty = Math.sin(angle) * speed;
      p.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
      p.style.opacity = '0';
    }, 10);
  }

  setTimeout(() => {
    particleContainer.remove();
  }, 1000);
}

/* ==========================================================================
   FUTURISTIC SEARCH ENGINE & CAMERA TARGET FLIGHT LOGIC
   ========================================================================== */

class GalaxySearchEngine {
  constructor() {
    this.searchInput = null;
    this.dropdown = null;
  }

  init() {
    this.searchInput = document.getElementById('planet-search-input');
    this.dropdown = document.getElementById('search-dropdown');

    if (!this.searchInput || !this.dropdown) return;

    // Real-time Input Listener
    this.searchInput.addEventListener('input', (e) => {
      this.handleSearch(e.target.value);
    });

    // Keyboard Enter Flight Listener
    this.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = this.searchInput.value.trim().toLowerCase();
        const match = PlanetData.find(p => p.name.toLowerCase().includes(query) || p.id.toLowerCase() === query);
        if (match) {
          this.flyToPlanet(match);
        }
      }
    });

    // Close Dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-container')) {
        this.dropdown.classList.remove('active');
      }
    });
  }

  handleSearch(query) {
    const q = query.trim().toLowerCase();
    if (q.length === 0) {
      this.dropdown.classList.remove('active');
      return;
    }

    const matches = PlanetData.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.category.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q)
    );

    if (matches.length === 0) {
      this.dropdown.innerHTML = `<div class="search-result-item" style="color:var(--text-muted);">No planets found</div>`;
      this.dropdown.classList.add('active');
      return;
    }

    let html = '';
    for (let p of matches) {
      html += `
        <div class="search-result-item" onclick="galaxySearch.flyToPlanetById('${p.id}')">
          <div class="search-result-name"><i class="${p.icon}"></i> ${p.name}</div>
          <div class="search-result-category">${p.category}</div>
        </div>
      `;
    }

    this.dropdown.innerHTML = html;
    this.dropdown.classList.add('active');
  }

  flyToPlanetById(planetId) {
    const planet = PlanetData.find(p => p.id === planetId);
    if (planet) {
      this.flyToPlanet(planet);
    }
  }

  flyToPlanet(planet) {
    this.dropdown.classList.remove('active');
    this.searchInput.value = planet.name;
    galaxyEngine.selectPlanet(planet);
  }
}

// Global Search Instance
const galaxySearch = new GalaxySearchEngine();

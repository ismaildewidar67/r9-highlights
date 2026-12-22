const highlights = [
  { year: 1993, club: "CRUZEIRO", title: "The first steps in Brazil", category: "goals", meta: "Cruzeiro · 1993", query: "Ronaldo Nazario Cruzeiro 1993 goals highlights", short: false, art: "art-3" },
  { year: 1994, club: "PSV EINDHOVEN", title: "A new force arrives in Europe", category: "goals", meta: "PSV · 1994", query: "Ronaldo Nazario PSV 1994 goals highlights", short: false, art: "art-2" },
  { year: 1995, club: "PSV EINDHOVEN", title: "The unstoppable scoring run", category: "goals", meta: "Eredivisie · 1995", query: "Ronaldo Nazario PSV 1995 goals", short: true, art: "art-2" },
  { year: 1996, club: "FC BARCELONA", title: "The Compostela solo run", category: "dribbles", meta: "La Liga · 1996", query: "Ronaldo Nazario Compostela solo goal 1996", short: true, art: "" },
  { year: 1997, club: "INTER MILAN", title: "The first season in Italy", category: "goals", meta: "Serie A · 1997", query: "Ronaldo Nazario Inter Milan 1997 goals highlights", short: true, art: "art-2" },
  { year: 1998, club: "INTER MILAN", title: "The run against Lazio", category: "dribbles", meta: "Serie A · 1998", query: "Ronaldo Nazario Inter Lazio solo goal 1998", short: true, art: "art-2" },
  { year: 1999, club: "BRAZIL", title: "Copa América final goal", category: "goals", meta: "Copa América · 1999", query: "Ronaldo Nazario Brazil Uruguay Copa America final 1999 goal", short: true, art: "" },
  { year: 2000, club: "INTER MILAN", title: "The emotional return", category: "goals", meta: "Inter · 2000", query: "Ronaldo Nazario Inter return Lazio 2000 comeback", short: false, art: "art-2" },
  { year: 2001, club: "INTER MILAN", title: "Back on the pitch", category: "goals", meta: "Inter · 2001", query: "Ronaldo Nazario Inter comeback goals 2001", short: false, art: "art-2" },
  { year: 2002, club: "BRAZIL", title: "Two goals. World champions.", category: "goals", meta: "World Cup final · 2002", query: "Ronaldo Nazario two goals Brazil Germany World Cup final 2002", short: true, art: "" },
  { year: 2003, club: "REAL MADRID", title: "The Old Trafford hat-trick", category: "goals", meta: "Champions League · 2003", query: "Ronaldo Nazario hat trick Manchester United Old Trafford 2003", short: true, art: "art-3" },
  { year: 2004, club: "REAL MADRID", title: "The Bernabéu finishes", category: "goals", meta: "La Liga · 2004", query: "Ronaldo Nazario Real Madrid goals 2004 highlights", short: false, art: "art-3" },
  { year: 2005, club: "REAL MADRID", title: "El Clásico at the Bernabéu", category: "goals", meta: "La Liga · 2005", query: "Ronaldo Nazario Real Madrid Barcelona 2005 highlights", short: false, art: "art-3" },
  { year: 2006, club: "BRAZIL", title: "World Cup record-breaker", category: "goals", meta: "World Cup · 2006", query: "Ronaldo Nazario goal Ghana 2006 World Cup record", short: true, art: "" },
  { year: 2007, club: "AC MILAN", title: "A dream Milan debut", category: "goals", meta: "Serie A · 2007", query: "Ronaldo Nazario AC Milan debut Livorno goal 2007", short: true, art: "art-3" },
  { year: 2008, club: "AC MILAN", title: "The brace against Siena", category: "goals", meta: "Serie A · 2008", query: "Ronaldo Nazario AC Milan Siena brace January 2008", short: false, art: "art-3" },
  { year: 2009, club: "CORINTHIANS", title: "The comeback at Corinthians", category: "goals", meta: "Campeonato Paulista · 2009", query: "Ronaldo Nazario Corinthians comeback Palmeiras 2009 goal", short: true, art: "art-2" },
  { year: 2010, club: "CORINTHIANS", title: "Goals back in Brazil", category: "goals", meta: "Corinthians · 2010", query: "Ronaldo Nazario Corinthians goals 2010 highlights", short: false, art: "art-2" },
  { year: 2011, club: "BRAZIL", title: "The final bow in the yellow shirt", category: "goals", meta: "Brazil · 2011", query: "Ronaldo Nazario farewell Brazil Romania 2011 highlights", short: false, art: "" }
];

const cards = document.getElementById("cards");
const yearGrid = document.getElementById("yearGrid");
const dialog = document.getElementById("videoDialog");
const sectionTitle = document.getElementById("sectionTitle");
const sectionEyebrow = document.getElementById("sectionEyebrow");
const saved = new Set(JSON.parse(localStorage.getItem("r9-saved") || "[]"));
let activeFilter = "all";
let selectedYear = null;
let deferredInstallPrompt = null;

function renderYears() {
  yearGrid.innerHTML = [...highlights].reverse().map(item => `
    <button class="year-chip ${selectedYear === item.year ? "selected" : ""}" data-year="${item.year}">${item.year}</button>
  `).join("");
  yearGrid.hidden = activeFilter !== "all";
}

function getVisibleHighlights() {
  let visible = highlights;
  if (activeFilter === "saved") visible = highlights.filter(item => saved.has(item.year));
  else if (activeFilter === "shorts") visible = highlights.filter(item => item.short);
  else if (activeFilter === "goals" || activeFilter === "dribbles") {
    visible = highlights.filter(item => item.category === activeFilter);
  }
  if (selectedYear && activeFilter === "all") {
    visible = visible.filter(item => item.year === selectedYear);
  } else {
    visible = [...visible].reverse();
  }
  return visible;
}

function render() {
  const visible = getVisibleHighlights();
  const heading = {
    all: ["1993 — 2011", "One moment every year"],
    shorts: ["QUICK WATCHES", "R9 in a few seconds"],
    goals: ["GOAL COLLECTION", "The finishes"],
    dribbles: ["SKILL COLLECTION", "Pace & close control"],
    saved: ["YOUR SAVED PICKS", "Saved highlights"]
  }[activeFilter];

  sectionEyebrow.textContent = heading[0];
  sectionTitle.textContent = heading[1];
  renderYears();
  cards.innerHTML = visible.map(item => `
    <article class="highlight-card ${item.art}" style="--accent:${item.art === "art-2" ? "#5d70e9" : item.art === "art-3" ? "#df9a3a" : "#d8ff3e"}">
      <div class="card-top">
        <span class="year-badge">${item.year} PICK</span>
        <button class="save ${saved.has(item.year) ? "saved" : ""}" data-save="${item.year}" aria-label="${saved.has(item.year) ? "Remove saved pick" : "Save pick"}">
          <svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4-6 4z"/></svg>
        </button>
      </div>
      <div class="card-content">
        <span class="card-club">${item.club}</span>
        <h3>${item.title}</h3>
        <p>${item.meta}</p>
        <div class="card-actions">
          <button class="watch-link" data-watch="${item.year}">▶ Watch highlights</button>
          <button class="short-link" data-short="${item.year}">Find a short ↗</button>
        </div>
      </div>
    </article>
  `).join("");

  if (!visible.length) {
    cards.innerHTML = `<p class="empty-state">${activeFilter === "saved" ? "No saved picks yet. Tap the bookmark on any year." : "No highlights in this section."}</p>`;
  }
}

function openHighlight(year, short = false) {
  const item = highlights.find(highlight => highlight.year === year);
  if (!item) return;
  const query = short ? `${item.query} shorts` : item.query;
  document.getElementById("dialogClub").textContent = `${item.club} · ${item.year}`;
  document.getElementById("dialogTitle").textContent = item.title;
  document.getElementById("dialogMeta").textContent = "Free public video search · no R9 account needed";
  document.getElementById("watchButton").onclick = () => {
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, "_blank", "noopener,noreferrer");
  };
  dialog.showModal();
}

cards.addEventListener("click", event => {
  const saveButton = event.target.closest("[data-save]");
  if (saveButton) {
    const year = Number(saveButton.dataset.save);
    saved.has(year) ? saved.delete(year) : saved.add(year);
    localStorage.setItem("r9-saved", JSON.stringify([...saved]));
    render();
    return;
  }
  const watchButton = event.target.closest("[data-watch]");
  if (watchButton) {
    openHighlight(Number(watchButton.dataset.watch));
    return;
  }
  const shortButton = event.target.closest("[data-short]");
  if (shortButton) openHighlight(Number(shortButton.dataset.short), true);
});

yearGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-year]");
  if (!button) return;
  selectedYear = selectedYear === Number(button.dataset.year) ? null : Number(button.dataset.year);
  render();
  cards.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    selectedYear = null;
    render();
  });
});

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.nav === "shorts" || button.dataset.nav === "saved" ? button.dataset.nav : "all";
    selectedYear = null;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

document.querySelectorAll(".career-item").forEach(button => {
  button.addEventListener("click", () => {
    const queries = {
      psv: "Ronaldo Nazario PSV Eindhoven highlights",
      barcelona: "Ronaldo Nazario Barcelona highlights",
      inter: "Ronaldo Nazario Inter Milan highlights",
      realmadrid: "Ronaldo Nazario Real Madrid highlights"
    };
    window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(queries[button.dataset.club])}`, "_blank", "noopener,noreferrer");
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
});

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

document.getElementById("installApp").addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
  } else {
    alert("R9 is free and needs no account. On your browser, choose “Add to Home screen” or “Install app” to keep it on your phone.");
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
}

render();

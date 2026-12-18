// CivilGuide website
// Uses TOPICS, ICONS, TUTORIALS, OBJ_TUTORIAL and OBJECTS from the app's own files,
// so whatever is in the app shows up here too.

{

const byId = (id) => document.getElementById(id);

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function difficultyWord(level) {
  if (level <= 3) return "Simple";
  if (level <= 7) return "Skilled";
  return "Advanced";
}


// ---------- try the table ----------

const board = document.querySelector(".board");
const areas = byId("areas");

areas.innerHTML = OBJECTS.map((obj) =>
  `<path d="${obj.d}" fill-rule="evenodd" tabindex="0" role="button" aria-label="${escapeHtml(obj.name)}" data-id="${obj.id}"/>`
).join("");

function pickObject(id) {
  const obj = OBJECTS.find((o) => o.id === id);
  const item = OBJ_TUTORIAL[id];
  const tutorial = item && TUTORIALS[item];

  areas.querySelectorAll("path").forEach((path) => {
    path.classList.toggle("picked", path.dataset.id === id);
  });

  byId("infoname").textContent = obj.name;
  byId("infolink").href = "app/index.html#obj-" + id;
  byId("infolink").textContent = "Open " + obj.name.toLowerCase() + " in the app";

  if (tutorial) {
    byId("infopill").textContent = tutorial.name + " tutorials, levels 1 to 10";
    byId("infotext").textContent = "How to get " + tutorial.name.toLowerCase() + " and make it yourself:";
    byId("infolevels").innerHTML = tutorial.levels.map((lesson) => `<li>${escapeHtml(lesson.t)}</li>`).join("");
  } else {
    byId("infopill").textContent = "Coming soon";
    byId("infotext").textContent = "The level 1 to 10 tutorials for this one are still being written.";
    byId("infolevels").innerHTML = "";
  }
}

areas.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (id) pickObject(id);
});

areas.addEventListener("keydown", (e) => {
  const id = e.target.dataset.id;
  if (id && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    pickObject(id);
  }
});

// briefly show every outline so people know the table is clickable
const boardWatcher = new IntersectionObserver((entries) => {
  if (!entries[0].isIntersecting) return;
  board.classList.add("hint");
  setTimeout(() => board.classList.remove("hint"), 1600);
  boardWatcher.disconnect();
}, { threshold: 0.4 });
boardWatcher.observe(board);


// ---------- levels 1 to 10 ----------

const tabs = byId("tabs");
const levelGrid = byId("levelgrid");

tabs.innerHTML = Object.entries(TUTORIALS).map(([item, tutorial], i) =>
  `<button role="tab" data-item="${item}" aria-selected="${i === 0}">${escapeHtml(tutorial.name)}</button>`
).join("");

function showLevels(item) {
  const tutorial = TUTORIALS[item];

  tabs.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-selected", button.dataset.item === item);
  });

  levelGrid.innerHTML = tutorial.levels.map((lesson, i) => {
    const level = i + 1;
    return `
      <li>
        <a href="app/index.html#tut-${item}-${level}">
          <span class="num">Level ${level}</span>
          <b>${escapeHtml(lesson.t)}</b>
          <span class="bar"><i style="width: ${level * 10}%"></i></span>
          <small>${difficultyWord(level)} · ${lesson.steps.length} steps</small>
        </a>
      </li>`;
  }).join("");
}

tabs.addEventListener("click", (e) => {
  const button = e.target.closest("[data-item]");
  if (button) showLevels(button.dataset.item);
});

showLevels(Object.keys(TUTORIALS).includes("water") ? "water" : Object.keys(TUTORIALS)[0]);


// ---------- app preview ----------

const appFrame = byId("appframe");

byId("screens").addEventListener("click", (e) => {
  const button = e.target.closest("[data-page]");
  if (!button) return;

  byId("screens").querySelectorAll("button").forEach((b) => {
    b.setAttribute("aria-pressed", b === button);
  });

  const address = "app/index.html#" + button.dataset.page;
  byId("frameurl").textContent = address;

  appFrame.src = address;
});


// ---------- village topics ----------

byId("topics").innerHTML = TOPICS.map((topic) => `
  <div class="topic" style="--color: ${topic.color}">
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[topic.id]}</svg>
    <h3>${escapeHtml(topic.name)}</h3>
    <p>${escapeHtml(topic.tag)}</p>
    <small>Course: ${escapeHtml(topic.course.title)}, ${topic.course.lessons.length} lessons</small>
  </div>`
).join("");


// ---------- status numbers ----------

const tutorialNames = Object.values(TUTORIALS).map((t) => t.name.toLowerCase());
const stepCount = Object.values(TUTORIALS).reduce(
  (total, t) => total + t.levels.reduce((sum, lesson) => sum + lesson.steps.length, 0), 0
);

const nameList = tutorialNames.length > 1
  ? tutorialNames.slice(0, -1).join(", ") + " and " + tutorialNames[tutorialNames.length - 1]
  : tutorialNames[0];

byId("donecount").textContent = `Level 1 to 10 tutorials for ${nameList} (${stepCount} steps)`;


// ---------- scroll bar and fade-ins ----------

const scrollBar = byId("scrollbar");

function updateScrollBar() {
  const page = document.documentElement;
  const scrolled = page.scrollTop || document.body.scrollTop;
  scrollBar.style.width = (scrolled / Math.max(1, page.scrollHeight - innerHeight)) * 100 + "%";
}

addEventListener("scroll", updateScrollBar, { passive: true });
addEventListener("resize", updateScrollBar);
updateScrollBar();

const revealWatcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("shown");
      revealWatcher.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => {
  if (reduceMotion) el.classList.add("shown");
  else revealWatcher.observe(el);
});

}

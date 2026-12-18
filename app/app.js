// CivilGuide - main app script
// Every page is drawn from a hash in the URL (#home, #courses, #tut-water-3 ...)
// so the back button and bookmarks just work.

{

const $ = (selector) => document.querySelector(selector);

// escape text before putting it inside HTML
function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function topicIcon(name, extra = "") {
  return `<svg viewBox="0 0 24 24" ${extra}>${ICONS[name] || ICONS.table}</svg>`;
}

// small icons used around the app
const icon = {
  play: '<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15.5 4 7.5 12l8 8 1.5-1.5L10.5 12 17 5.5z"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.5 14.5-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z"/></svg>',
  dot: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/></svg>',
  picture: '<svg viewBox="0 0 24 24"><path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2v8.6l4-4 3 3 3-3 4 4V7zm10 3a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/></svg>',
  bulb: '<svg viewBox="0 0 24 24"><path d="M9 21h6v-1H9zm3-19a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2z"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 20h4V11H4zm6 0h4V5h-4zm6 0h4v-7h-4z"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M3 5c3-1 6-1 8 1v14c-2-2-5-2-8-1zm18 0c-3-1-6-1-8 1v14c2-2 5-2 8-1z"/></svg>',
  globe: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 9h-3a15 15 0 0 0-1.3-6A8 8 0 0 1 18.9 11zM12 4c.9 1.2 1.8 3.6 2 7h-4c.2-3.4 1.1-5.8 2-7zM9.4 5a15 15 0 0 0-1.3 6h-3A8 8 0 0 1 9.4 5zM5.1 13h3a15 15 0 0 0 1.3 6A8 8 0 0 1 5.1 13zm6.9 7c-.9-1.2-1.8-3.6-2-7h4c-.2 3.4-1.1 5.8-2 7zm2.6-1a15 15 0 0 0 1.3-6h3a8 8 0 0 1-4.3 6z"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7 7 0 0 0-1.7-1L15 3h-4l-.3 2.9a7 7 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7 7 0 0 0 1.7 1L11 21h4l.3-2.9a7 7 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>',
};


// ---------- saved progress ----------
// stored in this browser only (localStorage)

let saved = { done: {}, seen: {}, name: "" };

try {
  Object.assign(saved, JSON.parse(localStorage.getItem("civilguide") || "{}"));
} catch (err) {
  // private mode or blocked storage, just start fresh
}

function saveProgress() {
  try {
    localStorage.setItem("civilguide", JSON.stringify(saved));
  } catch (err) {}
}

const topicsById = Object.fromEntries(TOPICS.map((topic) => [topic.id, topic]));
const objectsById = Object.fromEntries(OBJECTS.map((obj) => [obj.id, obj]));

// course lessons are "L:topic:number", item tutorial levels are "T:item:level"
const courseKeys = (topic) => topic.course.lessons.map((_, i) => `L:${topic.id}:${i + 1}`);
const tutorialKeys = (item) => TUTORIALS[item].levels.map((_, i) => `T:${item}:${i + 1}`);

const everyLessonKey = [
  ...TOPICS.flatMap(courseKeys),
  ...Object.keys(TUTORIALS).flatMap(tutorialKeys),
];

const countDone = (keys) => keys.filter((key) => saved.done[key]).length;

function getStats() {
  const done = countDone(everyLessonKey);
  const xp = done * XP_PER_LESSON;
  const level = Math.min(LEVELS.length, 1 + Math.floor(xp / XP_PER_LEVEL));

  return {
    done,
    total: everyLessonKey.length,
    xp,
    level,
    levelName: LEVELS[level - 1],
    xpIntoLevel: xp % XP_PER_LEVEL,
    percent: Math.round((done / everyLessonKey.length) * 100),
  };
}

function updateProgressDisplay() {
  const stats = getStats();

  $("#ring").style.setProperty("--p", stats.percent);
  $("#ringpct").textContent = stats.percent + "%";
  $("#lvl").textContent = "Level " + stats.level;
  $("#lvlname").textContent = stats.levelName;

  // phone header
  $("#mlvl").textContent = "Level " + stats.level;
  $("#mxp").textContent = stats.xpIntoLevel + " / " + XP_PER_LEVEL;
  $("#mbar").style.width = (stats.xpIntoLevel / XP_PER_LEVEL) * 100 + "%";
}


// ---------- navigation ----------

const sideLinks = [
  ["home", "Home", icon.home],
  ["progress", "Progress", icon.chart],
  ["courses", "Courses", icon.book],
  ["worlds", "Worlds", icon.globe],
  ["my-settings", "Settings", icon.gear],
];

const bottomLinks = [
  ["home", "Explore", icon.home],
  ["courses", "Courses", icon.book],
  ["progress", "Progress", icon.chart],
  ["worlds", "Worlds", icon.globe],
];

const navLink = ([hash, label, svg]) => `<a href="#${hash}" data-sec="${hash}">${svg}${label}</a>`;

$("#sidenav").innerHTML = sideLinks.map(navLink).join("");
$("#bnav").innerHTML = bottomLinks.map(navLink).join("");

// which nav button should light up for a page
function sectionFor(page) {
  if (/^(courses|course-|lesson-)/.test(page)) return "courses";
  if (/^(worlds|table|obj-|tut-)/.test(page)) return "worlds";
  if (page === "progress") return "progress";
  if (page === "my-settings") return "my-settings";
  return "home";
}

const isTouch = matchMedia("(hover:none)").matches;
const tapWord = () => (isTouch ? "Tap" : "Click");


// ---------- small building blocks ----------

function courseCard(topic) {
  const keys = courseKeys(topic);
  const percent = (countDone(keys) / keys.length) * 100;

  return `
    <a class="cc" href="#course-${topic.id}" style="--c:${topic.color}">
      <div class="th">${topicIcon(topic.id)}</div>
      <div class="bd">
        <b>${escapeHtml(topic.course.title)}</b>
        <small>${escapeHtml(topic.course.sub)}</small>
        <span class="play">${icon.play}</span>
        <span class="track"><i style="width:${percent}%"></i></span>
      </div>
    </a>`;
}

function tutorialCard(item) {
  const tutorial = TUTORIALS[item];
  const tableObject = OBJECTS.find((obj) => OBJ_TUTORIAL[obj.id] === item);
  const percent = (countDone(tutorialKeys(item)) / 10) * 100;

  return `
    <a class="cc" href="#obj-${tableObject.id}" style="--c:${tutorial.color}">
      <div class="th">${cropFromTable(tableObject)}</div>
      <div class="bd">
        <b>${escapeHtml(tutorial.name)}: levels 1 to 10</b>
        <small>From the table: ${escapeHtml(tutorial.from)}</small>
        <span class="play">${icon.play}</span>
        <span class="track"><i style="width:${percent}%"></i></span>
      </div>
    </a>`;
}

// shows just one object from the big table photo, using background-position
function cropFromTable(obj, extraStyle = "") {
  const IMAGE_SIZE = 1254;
  const [left, top, right, bottom] = obj.b;

  const side = Math.min(IMAGE_SIZE, Math.max(right - left, bottom - top) * 1.15 + 20);
  const centerX = (left + right) / 2;
  const centerY = (top + bottom) / 2;

  const cropLeft = Math.max(0, Math.min(IMAGE_SIZE - side, centerX - side / 2));
  const cropTop = Math.max(0, Math.min(IMAGE_SIZE - side, centerY - side / 2));

  const posX = side >= IMAGE_SIZE ? 0 : (cropLeft / (IMAGE_SIZE - side)) * 100;
  const posY = side >= IMAGE_SIZE ? 0 : (cropTop / (IMAGE_SIZE - side)) * 100;
  const zoom = (IMAGE_SIZE / side) * 100;

  return `<span class="cropimg" style="display:block;width:100%;height:100%;background:url(scene.jpg) ${posX}% ${posY}%/${zoom}% no-repeat;${extraStyle}" role="img" aria-label="${escapeHtml(obj.name)}"></span>`;
}

// a spot for a picture: shows the real file if it exists, otherwise a placeholder
function imageSlot(src, label, subLabel = "") {
  return `
    <div class="img" data-src="${src}">
      <img src="${src}" alt="" hidden>
      ${icon.picture}
      <b>${escapeHtml(label)}</b>
      ${subLabel ? `<span>${escapeHtml(subLabel)}</span>` : ""}
    </div>`;
}

const backButton = (hash, label) => `<a class="back" href="#${hash}">${icon.back}${escapeHtml(label)}</a>`;

function completeButton(key) {
  const isDone = saved.done[key];
  const label = isDone ? icon.check + "Completed" : icon.check + "Mark as complete (+" + XP_PER_LESSON + " XP)";
  return `<button class="btn wide ${isDone ? "done" : ""}" data-done="${key}">${label}</button>`;
}


// ---------- pages ----------

function homePage(openTopicId) {
  const topic = topicsById[openTopicId];

  const mapPicture = MAP_IMAGE
    ? `<img class="art" src="${escapeHtml(MAP_IMAGE)}" alt="Village map">`
    : `<div class="ph"><b>Village map image goes here</b><span>Set MAP_IMAGE in data.js</span></div>`;

  const pins = TOPICS.map((t) => `
    <a class="pin${t.id === openTopicId ? " on" : ""}" href="#topic-${t.id}" style="left:${t.x}%;top:${t.y}%;--c:${t.color}">
      <span class="lbl">${topicIcon(t.id)}<span><b>${escapeHtml(t.name)}</b><small>${tapWord()} to learn!</small></span></span>
      <span class="dot"></span>
    </a>`).join("");

  const map = `
    <div class="map">${mapPicture}${pins}</div>
    <div class="card hint">${icon.bulb}<span>${tapWord()} any highlighted spot to learn more!</span></div>`;

  let sidePanel;

  if (topic) {
    sidePanel = `
      <div class="card panel" style="--c:${topic.color}">
        <a class="x" href="#home" aria-label="Close">×</a>
        <div class="ptitle">${topicIcon(topic.id)}<div><h2>${escapeHtml(topic.name)}</h2><p>${escapeHtml(topic.tag)}</p></div></div>
        ${imageSlot(`img/topic-${topic.id}.jpg`, topic.name + " image goes here")}
        <p>${escapeHtml(topic.desc)}</p>
        <ul>${topic.items.map((item) => `<li>${icon.dot}${escapeHtml(item)}</li>`).join("")}</ul>
        <h3>Key tips:</h3>
        <ul class="tips">${topic.tips.map((tip) => `<li>${icon.check}${escapeHtml(tip)}</li>`).join("")}</ul>
        <a class="btn wide" href="#course-${topic.id}">${icon.play}Start Lesson</a>
      </div>`;
  } else {
    // nothing picked yet, so point new people at the tutorial
    sidePanel = `
      <div class="card panel">
        <div class="ptitle">${topicIcon("table")}<div><h2>Start here</h2><p>Your first world: the table</p></div></div>
        <a class="img photo" href="#table" style="aspect-ratio:1"><img src="scene.jpg" alt="The tutorial table"></a>
        <p>Everything on this table comes from somewhere. Pick any object to learn how to get it and make it, from level 1 up to level 10.</p>
        <a class="btn wide" href="#table">${icon.play}Open the tutorial</a>
      </div>`;
  }

  return `
    <div class="home"><div>${map}</div>${sidePanel}</div>
    <div class="card courses">
      <div class="sec"><h2>${icon.star}Popular Courses</h2><a href="#courses">View all →</a></div>
      <div class="row">
        ${Object.keys(TUTORIALS).map(tutorialCard).join("")}
        ${TOPICS.map(courseCard).join("")}
      </div>
    </div>`;
}

function coursesPage() {
  return `
    <div class="page">
      <div class="card big"><h2>Courses</h2><p class="sub">Village topics and hands-on item tutorials.</p></div>
      <div class="card courses">
        <div class="sec"><h2>${icon.star}Item tutorials, levels 1 to 10</h2></div>
        <div class="grid">${Object.keys(TUTORIALS).map(tutorialCard).join("")}</div>
      </div>
      <div class="card courses">
        <div class="sec"><h2>${icon.book}Village courses</h2></div>
        <div class="grid">${TOPICS.map(courseCard).join("")}</div>
      </div>
    </div>`;
}

function coursePage(topic) {
  const keys = courseKeys(topic);
  const nextIndex = keys.findIndex((key) => !saved.done[key]);
  const doneCount = countDone(keys);

  let startLabel = "Start";
  if (nextIndex < 0) startLabel = "Review";
  else if (doneCount) startLabel = "Continue";

  const lessonRows = topic.course.lessons.map((title, i) => {
    const isDone = saved.done[keys[i]];
    return `
      <li${isDone ? ' class="ok"' : ""}>
        <a href="#lesson-${topic.id}-${i + 1}">
          <span class="n">${isDone ? "✓" : i + 1}</span>
          <span>${escapeHtml(title)}</span>
          <small>${isDone ? "Done" : "Start"}</small>
        </a>
      </li>`;
  }).join("");

  return `
    <div class="page" style="--c:${topic.color}">
      ${backButton("topic-" + topic.id, "Back to " + topic.name)}
      <div class="card big">
        <div class="ptitle">${topicIcon(topic.id)}<div><h2>${escapeHtml(topic.course.title)}</h2><p>${escapeHtml(topic.course.sub)} · ${doneCount} of ${keys.length} done</p></div></div>
        ${imageSlot(`img/course-${topic.id}.jpg`, "Course image goes here")}
        <ol class="lessons">${lessonRows}</ol>
        <a class="btn wide" href="#lesson-${topic.id}-${(nextIndex < 0 ? 0 : nextIndex) + 1}">${icon.play}${startLabel} course</a>
      </div>
    </div>`;
}

function lessonPage(topic, number) {
  const key = `L:${topic.id}:${number}`;
  const lessons = topic.course.lessons;

  const prevLink = number > 1
    ? `<a class="btn ghost" href="#lesson-${topic.id}-${number - 1}">← Previous</a>`
    : "";
  const nextLink = number < lessons.length
    ? `<a class="btn ghost" href="#lesson-${topic.id}-${number + 1}">Next →</a>`
    : `<a class="btn ghost" href="#course-${topic.id}">Finish course</a>`;

  return `
    <div class="page" style="--c:${topic.color}">
      ${backButton("course-" + topic.id, "Back to " + topic.course.title)}
      <div class="card big">
        <p class="sub">${escapeHtml(topic.course.title)} · Lesson ${number} of ${lessons.length}</p>
        <h2>${escapeHtml(lessons[number - 1])}</h2>
        ${imageSlot(`img/lesson-${topic.id}-${number}.jpg`, "Lesson image goes here")}
        <div class="text"><b>Lesson content goes here.</b> This lesson is a placeholder for now.</div>
        ${completeButton(key)}
        <div class="pager">${prevLink}${nextLink}</div>
      </div>
    </div>`;
}

function tablePage() {
  const seenCount = OBJECTS.filter((obj) => saved.seen[obj.id]).length;

  const clickAreas = OBJECTS.map((obj) =>
    `<path d="${obj.d}" fill-rule="evenodd" tabindex="0" role="button" aria-label="${escapeHtml(obj.name)}" data-id="${obj.id}"${saved.seen[obj.id] ? ' class="seen"' : ""}/>`
  ).join("");

  return `
    <div class="page" style="max-width:none">
      ${backButton("worlds", "All worlds")}
      <div class="tscene">
        <div class="card big" style="align-self:stretch;max-width:900px;margin:0 auto;width:100%">
          <h2>What's on the table?</h2>
          <p class="sub">${tapWord()} any object to learn how to get it and make it. <span class="count">${seenCount} of ${OBJECTS.length} explored.</span></p>
        </div>
        <div class="scene${saved.flashed ? "" : " flash"}" id="scene">
          <img src="scene.jpg" alt="Top-down photo of a young man eating steak at a black table with food, plants and tools around him" width="1254" height="1254">
          <svg viewBox="0 0 1254 1254" id="areas" aria-label="Objects on the table">${clickAreas}</svg>
          <div class="bubble" id="bubble" aria-hidden="true"><b></b><span>${tapWord()} to learn!</span></div>
        </div>
      </div>
    </div>`;
}

function difficultyWord(level) {
  if (level <= 3) return "Simple";
  if (level <= 7) return "Skilled";
  return "Advanced";
}

function objectPage(obj) {
  saved.seen[obj.id] = 1;
  saveProgress();

  const item = OBJ_TUTORIAL[obj.id];
  const tutorial = item && TUTORIALS[item];

  let levelRows = "";
  for (let level = 1; level <= 10; level++) {
    const lesson = tutorial && tutorial.levels[level - 1];

    if (lesson) {
      const isDone = saved.done[`T:${item}:${level}`];
      levelRows += `
        <li${isDone ? ' class="ok"' : ""}>
          <a href="#tut-${item}-${level}">
            <span class="n">${isDone ? "✓" : level}</span>
            <span>${escapeHtml(lesson.t)}</span>
            <small>${difficultyWord(level)}</small>
          </a>
        </li>`;
    } else {
      levelRows += `
        <li>
          <a aria-disabled="true" style="opacity:.55;pointer-events:none">
            <span class="n">${level}</span>
            <span>Level ${level} tutorial</span>
            <small>Coming soon</small>
          </a>
        </li>`;
    }
  }

  let intro = "Level 1 to 10 tutorials for this item are coming soon.";
  let startButton = `<button class="btn wide" disabled style="opacity:.6;cursor:default">${icon.play}Start Lesson</button>`;

  if (tutorial) {
    intro = `How to get ${escapeHtml(tutorial.name.toLowerCase())} and make it yourself. Level 1 is the simplest. Level 10 is the hardest and gives the best result.`;
    const firstUnfinished = tutorialKeys(item).findIndex((key) => !saved.done[key]) + 1 || 1;
    startButton = `<a class="btn wide" href="#tut-${item}-${firstUnfinished}">${icon.play}Start Lesson</a>`;
  }

  return `
    <div class="page" style="--c:${tutorial ? tutorial.color : "#4e9dff"}">
      ${backButton("table", "Back to the table")}
      <div class="card big">
        <div class="objhead">
          <div class="objthumb">${cropFromTable(obj)}</div>
          <div><h2>${escapeHtml(obj.name)}</h2><p class="sub">${intro}</p></div>
        </div>
        <ol class="lessons">${levelRows}</ol>
        ${startButton}
      </div>
    </div>`;
}

// text you can paste into an image generator for one step
function imagePrompt(tutorial, lesson, step) {
  return `Step-by-step instructional illustration, clean painterly style, warm natural light, no text or labels. Topic: ${tutorial.name}, ${lesson.t}. Show this step: ${step[0]}. ${step[1]}`;
}

function tutorialPage(item, level) {
  const tutorial = TUTORIALS[item];
  const lesson = tutorial.levels[level - 1];
  const key = `T:${item}:${level}`;
  const tableObject = OBJECTS.find((obj) => OBJ_TUTORIAL[obj.id] === item);

  const steps = lesson.steps.map((step, i) => {
    const imagePath = `img/${item}-${level}-${i + 1}.jpg`;
    return `
      <div class="card step">
        <div class="stepimg">${imageSlot(imagePath, "Step " + (i + 1) + " image goes here", imagePath)}</div>
        <div class="stepbody">
          <span class="stepn">Step ${i + 1}</span>
          <h3>${escapeHtml(step[0])}</h3>
          <p>${escapeHtml(step[1])}</p>
          <details>
            <summary>Image prompt</summary>
            <p class="pr">${escapeHtml(imagePrompt(tutorial, lesson, step))}</p>
            <button class="btn ghost sm" data-copy>Copy prompt</button>
          </details>
        </div>
      </div>`;
  }).join("");

  const prevLink = level > 1
    ? `<a class="btn ghost" href="#tut-${item}-${level - 1}">← Level ${level - 1}</a>`
    : "";
  const nextLink = level < 10
    ? `<a class="btn ghost" href="#tut-${item}-${level + 1}">Level ${level + 1} →</a>`
    : `<a class="btn ghost" href="#obj-${tableObject.id}">All levels</a>`;

  return `
    <div class="page" style="--c:${tutorial.color}">
      ${backButton("obj-" + tableObject.id, "Back to " + tutorial.name + " levels")}
      <div class="card big">
        <p class="sub">${escapeHtml(tutorial.name)} · Level ${level} of 10</p>
        <h2>${escapeHtml(lesson.t)}</h2>
        <div class="meter">
          <span>Difficulty</span><i class="track"><i style="width:${level * 10}%"></i></i>
          <span>Quality</span><i class="track"><i style="width:${level * 10}%;background:var(--green)"></i></i>
        </div>
        <h3 class="h3">What you need</h3>
        <ul class="needs">${lesson.needs.map((thing) => `<li>${icon.dot}${escapeHtml(thing)}</li>`).join("")}</ul>
        ${lesson.safety ? `<p class="safety"><b>Safety:</b> ${escapeHtml(lesson.safety)}</p>` : ""}
      </div>
      ${steps}
      <div class="card big">
        ${completeButton(key)}
        <div class="pager">${prevLink}${nextLink}</div>
      </div>
    </div>`;
}

function progressPage() {
  const stats = getStats();

  const tutorialRows = Object.keys(TUTORIALS).map((item) => {
    const tutorial = TUTORIALS[item];
    const tableObject = OBJECTS.find((obj) => OBJ_TUTORIAL[obj.id] === item);
    const done = countDone(tutorialKeys(item));
    return `
      <a href="#obj-${tableObject.id}" style="--c:${tutorial.color}">
        ${topicIcon(tutorial.icon)}<b>${escapeHtml(tutorial.name)} tutorials</b><small>${done} of 10</small>
        <span class="track"><i style="width:${done * 10}%"></i></span>
      </a>`;
  });

  const courseRows = TOPICS.map((topic) => {
    const keys = courseKeys(topic);
    const done = countDone(keys);
    return `
      <a href="#course-${topic.id}" style="--c:${topic.color}">
        ${topicIcon(topic.id)}<b>${escapeHtml(topic.course.title)}</b><small>${done} of ${keys.length}</small>
        <span class="track"><i style="width:${(done / keys.length) * 100}%"></i></span>
      </a>`;
  });

  const heading = saved.name ? escapeHtml(saved.name) + "'s progress" : "Your progress";

  return `
    <div class="page">
      <div class="card big">
        <h2>${heading}</h2>
        <p class="sub">Level ${stats.level}: ${escapeHtml(stats.levelName)} · ${stats.xpIntoLevel} / ${XP_PER_LEVEL} XP to the next level</p>
        <div class="stats">
          <div class="stat"><b>${stats.percent}%</b><small>Complete</small></div>
          <div class="stat"><b>${stats.xp}</b><small>Total XP</small></div>
          <div class="stat"><b>${stats.done}</b><small>of ${stats.total} lessons</small></div>
        </div>
        <div class="bars">${[...tutorialRows, ...courseRows].join("")}</div>
      </div>
    </div>`;
}

function worldsPage() {
  const seenCount = OBJECTS.filter((obj) => saved.seen[obj.id]).length;
  const villagePicture = MAP_IMAGE ? `<img src="${escapeHtml(MAP_IMAGE)}" alt="">` : "Village image goes here";

  return `
    <div class="page">
      <div class="card big">
        <h2>Worlds</h2>
        <p class="sub">Each world is a place to explore and learn from.</p>
        <div class="worlds">
          <a class="world" href="#table">
            <div class="th"><img src="scene.jpg" alt=""></div>
            <div class="bd"><b>The table</b><small>Tutorial · ${seenCount} of ${OBJECTS.length} objects explored</small></div>
          </a>
          <a class="world" href="#home">
            <div class="th">${villagePicture}</div>
            <div class="bd"><b>The village</b><small>${TOPICS.length} topics</small></div>
          </a>
          <div class="world lock">
            <div class="th">More worlds coming soon</div>
            <div class="bd"><b>Locked</b><small>Keep learning to unlock</small></div>
          </div>
        </div>
      </div>
    </div>`;
}

function settingsPage() {
  return `
    <div class="page">
      <div class="card big">
        <h2>Settings</h2>
        <div class="field">
          <label for="nm">Your name</label>
          <input id="nm" value="${escapeHtml(saved.name)}" maxlength="40" autocomplete="off">
        </div>
        <p class="note">Progress is saved in this browser only.</p>
        <button class="btn ghost wide" id="reset">Reset all progress</button>
        <div class="confirm" id="conf" hidden>
          <p>This clears every completed lesson and explored object. It can't be undone.</p>
          <div class="pager">
            <button class="btn danger" id="yes">Reset progress</button>
            <button class="btn ghost" id="no">Keep my progress</button>
          </div>
        </div>
        <p class="note" id="snote" aria-live="polite"></p>
      </div>
    </div>`;
}


// ---------- router ----------

function showPage() {
  const page = location.hash.slice(1) || "home";
  let html;
  let title = "CivilGuide";
  let match;

  if (page === "home") {
    html = homePage();
  } else if ((match = page.match(/^topic-(\w+)$/)) && topicsById[match[1]]) {
    const topic = topicsById[match[1]];
    html = homePage(topic.id);
    title = topic.name;
  } else if (page === "courses") {
    html = coursesPage();
    title = "Courses";
  } else if ((match = page.match(/^course-(\w+)$/)) && topicsById[match[1]]) {
    const topic = topicsById[match[1]];
    html = coursePage(topic);
    title = topic.course.title;
  } else if (
    (match = page.match(/^lesson-(\w+)-(\d+)$/)) &&
    topicsById[match[1]] &&
    +match[2] >= 1 &&
    +match[2] <= topicsById[match[1]].course.lessons.length
  ) {
    const topic = topicsById[match[1]];
    html = lessonPage(topic, +match[2]);
    title = topic.course.lessons[match[2] - 1];
  } else if (page === "table") {
    html = tablePage();
    title = "What's on the table?";
  } else if ((match = page.match(/^obj-(\w+)$/)) && objectsById[match[1]]) {
    const obj = objectsById[match[1]];
    html = objectPage(obj);
    title = obj.name;
  } else if (
    (match = page.match(/^tut-(\w+)-(\d+)$/)) &&
    TUTORIALS[match[1]] &&
    +match[2] >= 1 &&
    +match[2] <= 10
  ) {
    html = tutorialPage(match[1], +match[2]);
    title = TUTORIALS[match[1]].levels[match[2] - 1].t;
  } else if (page === "progress") {
    html = progressPage();
    title = "Progress";
  } else if (page === "worlds") {
    html = worldsPage();
    title = "Worlds";
  } else if (page === "my-settings") {
    html = settingsPage();
    title = "Settings";
  } else {
    html = homePage(); // unknown hash, go home
  }

  $("#view").innerHTML = html;
  document.title = title === "CivilGuide" ? title : title + " · CivilGuide";

  const section = sectionFor(page);
  document.querySelectorAll("[data-sec]").forEach((link) => {
    link.classList.toggle("on", link.dataset.sec === section);
  });

  // search bar shows on phones only on the courses page
  document.querySelector(".topbar").classList.toggle("show", section === "courses" && page === "courses");
  $("#results").hidden = true;

  if (page === "table") setUpTable();

  // keep the scroll spot when switching topics on the map (desktop)
  if (!/^topic-/.test(page) || innerWidth <= 1100) scrollTo(0, 0);

  updateProgressDisplay();
}

addEventListener("hashchange", showPage);


// ---------- table scene ----------

function setUpTable() {
  const areas = $("#areas");
  const bubble = $("#bubble");

  function showBubble(obj) {
    bubble.querySelector("b").textContent = obj.name;
    // keep the label inside the picture
    bubble.style.left = Math.min(90, Math.max(10, obj.lx / 12.54)) + "%";
    bubble.style.top = Math.max(9, obj.ly / 12.54) + "%";
    bubble.classList.add("show");
  }

  const hideBubble = () => bubble.classList.remove("show");
  const openObject = (id) => { location.hash = "obj-" + id; };

  areas.addEventListener("pointerover", (e) => {
    const id = e.target.dataset.id;
    if (id && e.pointerType !== "touch") showBubble(objectsById[id]);
  });

  areas.addEventListener("pointerout", (e) => {
    if (e.target.dataset.id) hideBubble();
  });

  areas.addEventListener("focusin", (e) => {
    const id = e.target.dataset.id;
    if (id) showBubble(objectsById[id]);
  });

  areas.addEventListener("focusout", hideBubble);

  areas.addEventListener("click", (e) => {
    const id = e.target.dataset.id;
    if (id) openObject(id);
  });

  areas.addEventListener("keydown", (e) => {
    const id = e.target.dataset.id;
    if (id && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openObject(id);
    }
  });

  // outlines flash only the first time someone opens the table
  if (!saved.flashed) {
    saved.flashed = 1;
    saveProgress();
  }
}


// ---------- buttons ----------

document.addEventListener("click", (e) => {
  const doneButton = e.target.closest("[data-done]");
  if (doneButton) {
    const key = doneButton.dataset.done;
    if (saved.done[key]) delete saved.done[key];
    else saved.done[key] = 1;

    saveProgress();
    doneButton.outerHTML = completeButton(key);
    updateProgressDisplay();
    return;
  }

  const copyButton = e.target.closest("[data-copy]");
  if (copyButton) {
    const promptBox = copyButton.previousElementSibling;
    const text = promptBox.textContent;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(
        () => { copyButton.textContent = "Copied"; },
        () => {
          getSelection().selectAllChildren(promptBox);
          copyButton.textContent = "Press Ctrl+C to copy";
        }
      );
    }
    return;
  }

  // settings page
  if (e.target.id === "reset") {
    $("#conf").hidden = false;
    return;
  }
  if (e.target.id === "no") {
    $("#conf").hidden = true;
    return;
  }
  if (e.target.id === "yes") {
    saved.done = {};
    saved.seen = {};
    saveProgress();
    $("#conf").hidden = true;
    $("#snote").textContent = "Progress reset.";
    updateProgressDisplay();
    return;
  }

  // clicking anywhere else closes the search results
  if (!e.target.closest(".search")) $("#results").hidden = true;
});

document.addEventListener("input", (e) => {
  if (e.target.id === "nm") {
    saved.name = e.target.value.trim();
    saveProgress();
    $("#snote").textContent = "Saved.";
  }
});

// when a real picture exists for an image slot, show it instead of the placeholder
document.addEventListener("load", (e) => {
  if (e.target.matches && e.target.matches(".img>img")) {
    e.target.hidden = false;
    e.target.parentNode.classList.add("photo");
  }
}, true);


// ---------- search ----------

const searchList = [
  ...TOPICS.map((t) => ({ name: t.name, kind: "Topic", hash: "topic-" + t.id })),
  ...TOPICS.map((t) => ({ name: t.course.title, kind: "Course", hash: "course-" + t.id })),
  ...TOPICS.flatMap((t) =>
    t.course.lessons.map((lessonName, i) => ({ name: lessonName, kind: t.course.title, hash: `lesson-${t.id}-${i + 1}` }))
  ),
  ...Object.entries(TUTORIALS).flatMap(([item, tutorial]) =>
    tutorial.levels.map((lesson, i) => ({ name: lesson.t, kind: `${tutorial.name} level ${i + 1}`, hash: `tut-${item}-${i + 1}` }))
  ),
  ...OBJECTS.map((obj) => ({ name: obj.name, kind: "On the table", hash: "obj-" + obj.id })),
];

const searchBox = $("#q");
const resultsBox = $("#results");

searchBox.addEventListener("input", () => {
  const query = searchBox.value.trim().toLowerCase();

  if (!query) {
    resultsBox.hidden = true;
    return;
  }

  const hits = searchList
    .filter((entry) => (entry.name + " " + entry.kind).toLowerCase().includes(query))
    .slice(0, 10);

  resultsBox.innerHTML = hits.length
    ? hits.map((hit) => `<a href="#${hit.hash}"><span>${escapeHtml(hit.name)}</span><small>${escapeHtml(hit.kind)}</small></a>`).join("")
    : "<p>No matches.</p>";
  resultsBox.hidden = false;
});

searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const firstResult = $("#results a");
    if (firstResult) location.hash = firstResult.getAttribute("href").slice(1);
  }
  if (e.key === "Escape") resultsBox.hidden = true;
});


showPage();

}

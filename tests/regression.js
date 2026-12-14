"use strict";

function makeCanvasContext() {
  const noop = () => {};
  const grad = { addColorStop: noop };
  return {
    save: noop,
    restore: noop,
    clearRect: noop,
    fillRect: noop,
    strokeRect: noop,
    beginPath: noop,
    closePath: noop,
    moveTo: noop,
    lineTo: noop,
    quadraticCurveTo: noop,
    bezierCurveTo: noop,
    arc: noop,
    ellipse: noop,
    fill: noop,
    stroke: noop,
    translate: noop,
    rotate: noop,
    scale: noop,
    setLineDash: noop,
    drawImage: noop,
    fillText: noop,
    createLinearGradient: () => grad,
    createRadialGradient: () => grad,
    globalAlpha: 1,
    fillStyle: "#000",
    strokeStyle: "#000",
    shadowColor: "#000",
    shadowBlur: 0,
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    lineDashOffset: 0,
    font: "10px sans-serif",
    textAlign: "left",
    textBaseline: "alphabetic",
  };
}

function makeElement(id, tagName = "div") {
  const attrs = new Map();
  const classes = new Set();
  const el = {
    id,
    tagName: tagName.toUpperCase(),
    textContent: "",
    value: "",
    hidden: false,
    disabled: false,
    open: false,
    dataset: {},
    children: [],
    style: {
      properties: new Map(),
      setProperty(k, v) { this.properties.set(k, v); },
    },
    classList: {
      add(c) { classes.add(c); },
      remove(c) { classes.delete(c); },
      toggle(c, force) {
        if (force === undefined) {
          if (classes.has(c)) { classes.delete(c); return false; }
          classes.add(c); return true;
        }
        if (force) classes.add(c); else classes.delete(c);
        return Boolean(force);
      },
      contains(c) { return classes.has(c); },
    },
    setAttribute(k, v) { attrs.set(k, String(v)); },
    getAttribute(k) { return attrs.get(k) ?? null; },
    addEventListener: () => {},
    removeEventListener: () => {},
    append(...nodes) {
      for (const n of nodes) {
        if (n && n.tagName === "FRAG") {
          el.append(...n.children);
        } else if (n) {
          n.parentNode = el;
          el.children.push(n);
        }
      }
    },
    replaceChildren(...nodes) {
      el.children = [];
      el.append(...nodes);
    },
    querySelector: () => null,
    querySelectorAll: () => [],
    closest: () => null,
    focus: () => {},
    showModal() { el.open = true; },
    close() { el.open = false; },
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 720 }),
    get firstElementChild() { return el.children[0] || null; },
    remove() {
      if (el.parentNode) {
        const idx = el.parentNode.children.indexOf(el);
        if (idx !== -1) el.parentNode.children.splice(idx, 1);
      }
    },
    animate: () => ({ cancel: () => {} }),
  };
  return el;
}

class HTMLCanvasElement {}
class HTMLInputElement {}
class HTMLSelectElement {}

const storage = new Map();
const elementsById = new Map();
function getEl(id, tagName = "div") {
  if (!elementsById.has(id)) {
    elementsById.set(id, makeElement(id, tagName));
  }
  return elementsById.get(id);
}

const canvasEl = new HTMLCanvasElement();
Object.assign(canvasEl, makeElement("gameCanvas", "canvas"), {
  width: 1280,
  height: 720,
  getContext: () => makeCanvasContext(),
  setPointerCapture: () => {},
});
elementsById.set("gameCanvas", canvasEl);

const gameHudEl = makeElement("gameplayHud");
const gameStageEl = makeElement("gameStage");

globalThis.console = {
  log: (...args) => print(args.join(" ")),
  warn: (...args) => print("WARN:", args.join(" ")),
  error: (...args) => print("CONSOLE_ERROR:", args.join(" ")),
};
globalThis.HTMLCanvasElement = HTMLCanvasElement;
globalThis.HTMLInputElement = HTMLInputElement;
globalThis.HTMLSelectElement = HTMLSelectElement;
globalThis.requestAnimationFrame = () => 1;
globalThis.setTimeout = () => 1;
globalThis.clearTimeout = () => {};
globalThis.window = globalThis;
globalThis.localStorage = {
  getItem: (k) => (storage.has(k) ? storage.get(k) : null),
  setItem: (k, v) => storage.set(k, String(v)),
  removeItem: (k) => storage.delete(k),
};
globalThis.matchMedia = () => ({ matches: false });
globalThis.document = {
  activeElement: null,
  getElementById: (id) => getEl(id),
  createElement: (tag) => {
    const el = makeElement("", tag);
    if (String(tag).toLowerCase() === "canvas") {
      el.width = 1280;
      el.height = 720;
      el.getContext = () => makeCanvasContext();
    }
    return el;
  },
  createDocumentFragment: () => makeElement("frag"),
  querySelector: (sel) => {
    if (sel === ".game-stage") return gameStageEl;
    if (sel === ".game-hud") return gameHudEl;
    if (sel === ".pressure-gauge") return getEl("pressureGauge");
    if (sel === ".progress-track") return getEl("progressTrack");
    if (sel === ".level-heading-copy") return getEl("levelHeadingCopy");
    return null;
  },
  querySelectorAll: () => [],
  addEventListener: () => {},
};

function assert(cond, message) {
  if (!cond) {
    throw new Error("ASSERTION FAILED: " + message);
  }
}

load("level-config.js");
load("game.js");
load("hud.js");

const g = window.reefGame;
assert(g && g.levels.length === 5, "Expected 5 campaign levels");

// 1. Validate all 5 level solutions & daily variants
for (const level of g.levels) {
  assert(g.hasValidPuzzleSolution(level), `Level ${level.id} should be solvable`);
  const variant = g.generatePuzzleVariation(level.id, 20261214);
  assert(variant && g.hasValidPuzzleSolution(variant), `Daily variant for level ${level.id} should be solvable`);
}

// 2. Five-level campaign progression, discoveries, clues, and achievements
g.resetProgress();
const routes = {
  1: [["intake", "junction-a"], ["junction-a", "autoclave"]],
  2: [["intake", "cyan-junction"], ["cyan-junction", "autoclave"]],
  3: [["intake", "pressure-valve"], ["pressure-valve", "deep-junction"], ["deep-junction", "autoclave"]],
  4: [["intake", "upper-junction"], ["upper-junction", "tide-switch"], ["tide-switch", "autoclave"]],
  5: [
    ["intake", "charge-filter"],
    ["charge-filter", "pressure-valve"],
    ["pressure-valve", "lower-gate"],
    ["lower-gate", "deep-node-d"],
    ["deep-node-d", "autoclave"],
  ],
};

for (let lvl = 1; lvl <= 5; lvl++) {
  assert(g.startLevel(lvl, "CAMPAIGN"), `Start campaign level ${lvl}`);
  assert(g.continueStory(), `Enter campaign level ${lvl}`);
  assert(g.discoverCurrentClue(), `Log environmental clue on level ${lvl}`);
  assert(!g.discoverCurrentClue(), `Prevent duplicate clue on level ${lvl}`);
  assert(g.discoverCurrentObject(), `Log primary discovery on level ${lvl}`);
  assert(!g.discoverCurrentObject(), `Prevent duplicate discovery on level ${lvl}`);

  for (const [a, b] of routes[lvl]) {
    let connected = g.connectNodes(a, b);
    let ticks = 0;
    while (!connected && ticks < 200) {
      g.update(0.05);
      connected = g.connectNodes(a, b);
      ticks++;
    }
    assert(connected, `Level ${lvl} connect ${a} -> ${b}`);
  }
  for (let i = 0; i < 120 && g.state.currentScreen === g.screens.PLAYING; i++) {
    g.update(0.05);
    g.render();
  }
  assert(
    g.state.currentScreen === (lvl < 5 ? g.screens.LEVEL_COMPLETE : g.screens.FINAL_VICTORY),
    `Level ${lvl} reached expected completion screen`,
  );
}

assert(g.state.achievements.includes("reef-archivist"), "Reef Archivist unlocked");
assert(g.state.achievements.includes("autoclave-champion"), "Autoclave Champion unlocked");

// 3. All 3 difficulty modes across all 5 levels in Practice
for (const mode of ["EASY", "NORMAL", "HARD"]) {
  assert(g.setDifficultyMode(mode), `Set difficulty ${mode}`);
  for (const lvl of g.levels) {
    assert(g.startLevel(lvl.id, "PRACTICE"), `Start level ${lvl.id} in PRACTICE (${mode})`);
    assert(g.continueStory(), `Enter level ${lvl.id} in PRACTICE (${mode})`);
    g.update(0.05);
    g.render();
  }
}

// 4. Save-data validation and corrupted-storage recovery
localStorage.setItem("bioluminescentReefSave", "{bad-json");
const recovered = g.readSaveData();
assert(recovered.unlockedLevels.length === 1 && recovered.unlockedLevels[0] === 1, "Corrupted JSON recovers to Level 1");
localStorage.setItem("bioluminescentReefSave", JSON.stringify({
  completedLevels: [1, 99],
  bestScore: 999999999999,
  achievements: ["fake-ach", "reef-explorer"],
  discoveredClues: ["fake-clue", "nursery-coral"],
}));
const clamped = g.readSaveData();
assert(clamped.bestScore === 1000000000, "Out-of-range bestScore is clamped");
assert(!clamped.achievements.includes("fake-ach") && clamped.achievements.includes("reef-explorer"), "Unknown achievements filtered");
assert(!clamped.discoveredClues.includes("fake-clue") && clamped.discoveredClues.includes("nursery-coral"), "Unknown clues filtered");

localStorage.setItem("bioluminescentReefCoopSave", "null");
const coopRecovered = g.readCooperativeProgress();
assert(coopRecovered.unlockedLevels[0] === 1, "Corrupted co-op save recovers safely");

print("REGRESSION SUITE PASSED!");

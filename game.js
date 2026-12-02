(() => {
  "use strict";

  const WIDTH = 1280;
  const HEIGHT = 720;
  const MAX_DELTA_TIME = 0.05;
  const PARTICLE_COUNT = 72;
  const BUBBLE_COUNT = 16;
  const EFFECT_PARTICLE_COUNT = 96;
  const ENVIRONMENT_THEMES = Object.freeze({
    1: {
      surface: "#09203a",
      midwater: "#0b3d55",
      lower: "#0b5660",
      deep: "#031b31",
      glow: "rgba(44, 197, 178, 0.2)",
      haze: "rgba(57, 224, 206, 0.09)",
      reef: "#073146",
      shelf: "#1a5060",
      ray: "#b9fff0",
      current: "#42d5cb",
      coral: "#45f0e2",
      coralAccent: "#a77aff",
      particle: "#d9ffff",
      activeRail: "#53f5ff",
      atmosphere: "calm",
    },
    2: {
      surface: "#081a39",
      midwater: "#123d6a",
      lower: "#075a78",
      deep: "#06182f",
      glow: "rgba(45, 136, 232, 0.2)",
      haze: "rgba(72, 179, 255, 0.1)",
      reef: "#0a3152",
      shelf: "#164c69",
      ray: "#9bdcff",
      current: "#40bfff",
      coral: "#48d9ff",
      coralAccent: "#8c8dff",
      particle: "#bcecff",
      activeRail: "#59caff",
      atmosphere: "current",
    },
    3: {
      surface: "#07142b",
      midwater: "#0a2945",
      lower: "#123c5b",
      deep: "#020d21",
      glow: "rgba(61, 120, 176, 0.16)",
      haze: "rgba(107, 168, 214, 0.065)",
      reef: "#08263e",
      shelf: "#16445b",
      ray: "#a9d8ff",
      current: "#68b5e7",
      coral: "#52cde0",
      coralAccent: "#8c8aff",
      particle: "#c5e5ff",
      activeRail: "#6bd5ff",
      atmosphere: "pressure",
    },
    4: {
      surface: "#061b32",
      midwater: "#0a4055",
      lower: "#0c5961",
      deep: "#03172d",
      glow: "rgba(32, 174, 178, 0.18)",
      haze: "rgba(80, 219, 211, 0.085)",
      reef: "#073447",
      shelf: "#174e61",
      ray: "#a1fff1",
      current: "#3de6d0",
      coral: "#40e4d7",
      coralAccent: "#9f89ff",
      particle: "#c9fff5",
      activeRail: "#5cffe4",
      atmosphere: "current",
    },
    5: {
      surface: "#0b102b",
      midwater: "#18294f",
      lower: "#173d62",
      deep: "#030b20",
      glow: "rgba(133, 87, 210, 0.2)",
      haze: "rgba(103, 148, 237, 0.085)",
      reef: "#171e43",
      shelf: "#243b5a",
      ray: "#d4bdff",
      current: "#8caeff",
      coral: "#7be9ed",
      coralAccent: "#c18cff",
      particle: "#ded7ff",
      activeRail: "#8fe9ff",
      atmosphere: "final",
    },
  });
  const LIGHT_RAYS = Object.freeze([
    { origin: 235, spread: 105, length: 590, phase: 0.2, alpha: 0.09 },
    { origin: 510, spread: 88, length: 500, phase: 1.6, alpha: 0.07 },
    { origin: 790, spread: 120, length: 560, phase: 2.8, alpha: 0.08 },
    { origin: 1080, spread: 100, length: 510, phase: 4.1, alpha: 0.07 },
  ]);
  const CORAL_BRANCHES = Object.freeze([
    [0, 0, -31, -42, -24, -98],
    [0, -20, 26, -48, 18, -83],
    [-17, -45, -49, -68, -54, -111],
    [12, -48, 48, -71, 51, -116],
    [-28, -73, -6, -93, -10, -129],
    [31, -77, 9, -99, 15, -137],
  ]);
  const ACTIVE_RAIL_DASH = Object.freeze([3, 9]);
  const IDLE_RAIL_DASH = Object.freeze([3, 12]);
  const CURRENT_DASH = Object.freeze([18, 30]);
  const SOLID_DASH = Object.freeze([]);
  const SELECTED_NODE_DASH = Object.freeze([4, 4]);
  const NODE_MOVE_AREA = Object.freeze({
    left: 295,
    right: 985,
    top: 140,
    bottom: 610,
  });
  const DRAG_THRESHOLD = 4;
  const NODE_RETURN_SPEED = 720;
  const NODE_COUNTS = [8, 10, 12, 14, 16];
  const DISPLAY_SCALE_OPTIONS = [1, 0.9, 0.8];
  const ACHIEVEMENTS = Object.freeze([
    {
      id: "first-connection",
      title: "First Connection",
      description: "Establish a valid rail connection.",
    },
    {
      id: "reef-explorer",
      title: "Reef Explorer",
      description: "Complete Reef Awakening.",
    },
    {
      id: "current-master",
      title: "Current Master",
      description: "Complete Charged Currents.",
    },
    {
      id: "deep-sea-expert",
      title: "Deep Sea Expert",
      description: "Complete Pressure Depths.",
    },
    {
      id: "barrier-breaker",
      title: "Barrier Breaker",
      description: "Complete Tidal Barriers.",
    },
    {
      id: "autoclave-champion",
      title: "Autoclave Champion",
      description: "Complete The Final Autoclave.",
    },
  ]);
  const LEVEL_ACHIEVEMENTS = Object.freeze({
    1: "reef-explorer",
    2: "current-master",
    3: "deep-sea-expert",
    4: "barrier-breaker",
    5: "autoclave-champion",
  });
  const ACHIEVEMENT_IDS = new Set(ACHIEVEMENTS.map(({ id }) => id));
  const CHARGE_PALETTE = Object.freeze({
    CYAN: { color: "#53f5ff" },
    PURPLE: { color: "#c27bff" },
    GREEN: { color: "#66ffc0" },
    GOLD: { color: "#ffd36a" },
  });
  const AUDIO_CUES = Object.freeze({
    ui: [{ frequency: 720, endFrequency: 560, duration: 0.045, volume: 0.035 }],
    connect: [
      { frequency: 420, endFrequency: 560, duration: 0.12, volume: 0.055 },
      {
        frequency: 620,
        endFrequency: 780,
        duration: 0.16,
        delay: 0.09,
        volume: 0.045,
      },
    ],
    disconnect: [
      { frequency: 520, endFrequency: 310, duration: 0.16, volume: 0.045 },
    ],
    invalid: [
      { frequency: 260, endFrequency: 180, duration: 0.12, volume: 0.04 },
      {
        frequency: 190,
        endFrequency: 140,
        duration: 0.15,
        delay: 0.08,
        volume: 0.035,
      },
    ],
    complete: [
      { frequency: 523.25, duration: 0.18, volume: 0.045 },
      { frequency: 659.25, duration: 0.18, delay: 0.12, volume: 0.045 },
      { frequency: 783.99, duration: 0.3, delay: 0.24, volume: 0.05 },
    ],
    failure: [
      { frequency: 240, endFrequency: 110, duration: 0.42, volume: 0.05 },
    ],
    bubble: [
      { frequency: 470, endFrequency: 310, duration: 0.16, volume: 0.018 },
    ],
    achievement: [
      { frequency: 587.33, duration: 0.12, volume: 0.035 },
      { frequency: 783.99, duration: 0.14, delay: 0.08, volume: 0.04 },
      { frequency: 987.77, duration: 0.2, delay: 0.18, volume: 0.045 },
    ],
    victory: [
      { frequency: 392, duration: 0.38, volume: 0.035 },
      { frequency: 523.25, duration: 0.42, delay: 0.08, volume: 0.04 },
      { frequency: 659.25, duration: 0.48, delay: 0.16, volume: 0.04 },
      { frequency: 783.99, duration: 0.62, delay: 0.24, volume: 0.045 },
    ],
  });
  const ALL_CHARGE_TYPES = Object.keys(CHARGE_PALETTE);
  const SAVE_KEY = "bioluminescentReefSave";
  const DIFFICULTY_MODIFIERS = Object.freeze({
    EASY: { timerMultiplier: 1.35, hintLimit: 3, reserveBonus: 1 },
    NORMAL: { timerMultiplier: 1, hintLimit: 2, reserveBonus: 0 },
    HARD: { timerMultiplier: 0.85, hintLimit: 1, reserveBonus: -1 },
  });
  const SCREEN_STATES = Object.freeze({
    MAIN_MENU: "MAIN_MENU",
    LEVEL_SELECT: "LEVEL_SELECT",
    HOW_TO_PLAY: "HOW_TO_PLAY",
    DAILY_CHALLENGE: "DAILY_CHALLENGE",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    DAILY_COMPLETE: "DAILY_COMPLETE",
    GAME_OVER: "GAME_OVER",
    FINAL_VICTORY: "FINAL_VICTORY",
    SETTINGS: "SETTINGS",
    CREDITS: "CREDITS",
    PROGRESS: "PROGRESS",
  });
  const LEVEL_CONFIGS = window.LEVEL_CONFIGS;
  const canvas = document.getElementById("gameCanvas");
  const gameStage = document.querySelector(".game-stage");
  const gameState = {
    currentScreen: SCREEN_STATES.MAIN_MENU,
    currentLevel: 1,
    unlockedLevels: [1],
    completedLevels: [],
    achievements: [],
    score: 0,
    timer: 0,
    initialTimer: 0,
    levelElapsedTime: 0,
    pressure: 1,
    pressureUnsafeTime: 0,
    sterilizationProgress: 0,
    chargeReserve: null,
    maxChargeReserve: null,
    selectedNode: null,
    totalRails: 0,
    activeConnections: 0,
    connectionStartNodeId: null,
    connectionDestinationNodeId: null,
    networkStatus: "STANDBY",
    isRunning: false,
    isPaused: false,
    gameOver: false,
    isVictory: false,
    difficultyMode: "NORMAL",
    activeDifficultyMode: "NORMAL",
    activeMode: "CAMPAIGN",
    hintsUsedThisLevel: 0,
    comboCount: 0,
    earnedStars: 0,
    statistics: null,
    dailyChallengeCompletions: 0,
    dailyChallenge: null,
    soundEnabled: true,
    musicEnabled: true,
    masterVolume: 0.7,
    displayScale: 1,
  };

  let context;
  let previousFrameTime = 0;
  let visualTime = 0;
  let particles = [];
  let bubbles = [];
  let effectParticles = [];
  let effectParticleCursor = 0;
  let currentNodes = [];
  let currentRails = [];
  let currentBarriers = [];
  let hoveredNodeId = null;
  let keyboardFocusNodeId = null;
  let dragSession = null;
  let pendingStartNodeId = null;
  let invalidNodeIds = new Set();
  let invalidHighlightTime = 0;
  let bestScore = 0;
  let frameLoopStarted = false;
  let audioContext = null;
  let ambientNoiseBuffer = null;
  let masterAudioGain = null;
  let musicAudioGain = null;
  let soundEffectsGain = null;
  let musicSources = [];
  let bubbleAudioCooldown = 0;
  let backgroundCacheCanvas = null;
  let backgroundCacheLevel = 0;
  let levelTransitionAnimation = null;
  let levelHeadingAnimation = null;
  const railPointScratch = { x: 0, y: 0 };
  const reducedMotionPreference =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  let audioUnavailableWarningShown = false;

  function initGame() {
    if (frameLoopStarted) {
      return;
    }

    try {
      validateLevelConfigurations();

      if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error('Canvas element with ID "gameCanvas" was not found.');
      }

      context = canvas.getContext("2d");
      if (!context) {
        throw new Error("A 2D Canvas rendering context is not available.");
      }

      registerNodeInput();
      const savedData = readSaveData();
      gameState.unlockedLevels = savedData.unlockedLevels;
      gameState.completedLevels = savedData.completedLevels;
      gameState.soundEnabled = savedData.soundEnabled;
      gameState.musicEnabled = savedData.musicEnabled;
      gameState.masterVolume = savedData.masterVolume;
      gameState.displayScale = savedData.displayScale;
      gameState.achievements = savedData.achievements;
      gameState.difficultyMode = savedData.difficultyMode;
      gameState.statistics = savedData.statistics;
      gameState.dailyChallengeCompletions =
        savedData.dailyChallengeCompletions;
      gameState.dailyChallenge = savedData.dailyChallenge;
      applyDisplayScale();
      bestScore = savedData.bestScore;
      particles = createParticles();
      bubbles = createBubbles();
      effectParticles = createEffectParticlePool();
      refreshBackgroundCache();
      frameLoopStarted = true;
      requestAnimationFrame(gameLoop);
    } catch (error) {
      console.error("Game initialization failed:", error);
      displayError(error);
    }
  }

  function validateLevelConfigurations() {
    if (!Array.isArray(LEVEL_CONFIGS) || LEVEL_CONFIGS.length !== 5) {
      throw new Error("Exactly five level configurations are required.");
    }

    const levelIds = new Set(LEVEL_CONFIGS.map((level) => level.id));
    if (
      levelIds.size !== 5 ||
      ![1, 2, 3, 4, 5].every((levelId) => levelIds.has(levelId))
    ) {
      throw new Error("Level configurations must have unique IDs from 1 to 5.");
    }

    for (const level of LEVEL_CONFIGS) {
      if (
        !level.name ||
        !level.difficulty ||
        !level.objective ||
        typeof level.timerEnabled !== "boolean" ||
        !Number.isFinite(level.sterilizationRate) ||
        level.sterilizationRate <= 0 ||
        (level.chargeReserve !== undefined &&
          (!Number.isFinite(level.chargeReserve) || level.chargeReserve < 0)) ||
        !level.nodeConfiguration ||
        !level.railConfiguration ||
        !level.barrierConfiguration ||
        !Number.isFinite(level.initialPressure) ||
        !Number.isFinite(level.timeLimit) ||
        (level.timerEnabled && level.timeLimit <= 0) ||
        !level.completionRequirements
      ) {
        throw new Error(`Level ${level.id} is missing required configuration.`);
      }

      const nodes = level.nodeConfiguration.nodes;
      if (!Array.isArray(nodes) || nodes.length !== NODE_COUNTS[level.id - 1]) {
        throw new Error(
          `Level ${level.id} must configure ${NODE_COUNTS[level.id - 1]} nodes.`,
        );
      }

      const nodeIds = new Set();
      let sourceCount = 0;
      let targetCount = 0;
      for (const node of nodes) {
        const chargeType = String(node.chargeType || node.charge || "").toUpperCase();
        if (
          !node.id ||
          nodeIds.has(node.id) ||
          !Number.isFinite(node.x) ||
          !Number.isFinite(node.y) ||
          node.x < 260 ||
          node.x > WIDTH - 260 ||
          node.y < 160 ||
          node.y > HEIGHT - 80 ||
          !CHARGE_PALETTE[chargeType]
        ) {
          throw new Error(`Level ${level.id} contains an invalid node configuration.`);
        }
        nodeIds.add(node.id);
        sourceCount += node.type === "source" ? 1 : 0;
        targetCount += node.type === "target" ? 1 : 0;
      }
      if (sourceCount !== 1 || targetCount !== 1) {
        throw new Error(`Level ${level.id} must configure one source and one target node.`);
      }

      const connections = level.railConfiguration.connections;
      if (!Array.isArray(connections) || connections.length === 0) {
        throw new Error(`Level ${level.id} must configure at least one rail.`);
      }

      const railKeys = new Set();
      for (const connection of connections) {
        if (
          !Array.isArray(connection) ||
          connection.length !== 2 ||
          !nodeIds.has(connection[0]) ||
          !nodeIds.has(connection[1]) ||
          connection[0] === connection[1]
        ) {
          throw new Error(`Level ${level.id} contains an invalid rail connection.`);
        }

        const key = [connection[0], connection[1]].sort().join("|");
        if (railKeys.has(key)) {
          throw new Error(`Level ${level.id} contains a duplicate rail connection.`);
        }
        railKeys.add(key);
      }

      const barriers = level.barrierConfiguration.barriers;
      if (!Array.isArray(barriers)) {
        throw new Error(`Level ${level.id} must configure its barriers as an array.`);
      }
      const barrierIds = new Set();
      for (const barrier of barriers) {
        if (
          !level.barrierConfiguration.enabled ||
          !barrier.id ||
          barrierIds.has(barrier.id) ||
          !Number.isFinite(barrier.period) ||
          barrier.period <= 0 ||
          !Number.isFinite(barrier.openDuration) ||
          barrier.openDuration <= 0 ||
          barrier.openDuration > barrier.period ||
          !Array.isArray(barrier.railKeys) ||
          barrier.railKeys.length === 0
        ) {
          throw new Error(`Level ${level.id} contains an invalid barrier configuration.`);
        }
        barrierIds.add(barrier.id);
        for (const railKey of barrier.railKeys) {
          if (!Array.isArray(railKey) || railKey.length !== 2) {
            throw new Error(`Barrier ${barrier.id} has an invalid rail key.`);
          }
          const [startNodeId, endNodeId] = railKey;
          if (!railKeys.has([startNodeId, endNodeId].sort().join("|"))) {
            throw new Error(
              `Barrier ${barrier.id} references an unconfigured rail in level ${level.id}.`,
            );
          }
        }
      }

      const requirements = level.completionRequirements;
      if (
        !Number.isFinite(requirements.requiredConnections) ||
        requirements.requiredConnections < 1 ||
        requirements.requiredConnections > connections.length ||
        !Number.isFinite(requirements.sterilizationTarget) ||
        requirements.sterilizationTarget <= 0 ||
        requirements.sterilizationTarget > 100 ||
        (requirements.minimumChargeReserve !== undefined &&
          (!Number.isFinite(requirements.minimumChargeReserve) ||
            requirements.minimumChargeReserve < 0 ||
            !Number.isFinite(level.chargeReserve) ||
            requirements.minimumChargeReserve > level.chargeReserve)) ||
        (requirements.pressureRange &&
          (!Array.isArray(requirements.pressureRange) ||
            requirements.pressureRange.length !== 2 ||
            requirements.pressureRange[0] < 0 ||
            requirements.pressureRange[1] > 1 ||
            requirements.pressureRange[0] >= requirements.pressureRange[1]))
      ) {
        throw new Error(`Level ${level.id} contains invalid completion requirements.`);
      }
      if (
        requirements.barriersMustBeOpen &&
        (!level.barrierConfiguration.enabled || barriers.length === 0)
      ) {
        throw new Error(`Level ${level.id} requires open barriers but configures none.`);
      }

      for (const [key, path] of Object.entries(level.railConfiguration.paths || {})) {
        const [startNodeId, endNodeId] = key.split("|");
        if (
          !railKeys.has([startNodeId, endNodeId].sort().join("|")) ||
          (path.controlPoint &&
            (!Number.isFinite(path.controlPoint.x) ||
              !Number.isFinite(path.controlPoint.y))) ||
          (path.width !== undefined &&
            (!Number.isFinite(path.width) || path.width <= 0))
        ) {
          throw new Error(`Level ${level.id} contains invalid rail path metadata.`);
        }
      }
    }
  }

  function createEmptyStatistics() {
    return {
      totalLevelsCompleted: 0,
      totalAttempts: 0,
      totalSuccessfulConnections: 0,
      totalHintsUsed: 0,
      totalStarsEarned: 0,
      bestPerformanceByLevel: {},
    };
  }

  function getUtcDateKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function createDailyChallengeDefinition(dateKey) {
    if (
      typeof dateKey !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)
    ) {
      return null;
    }

    const date = new Date(`${dateKey}T00:00:00.000Z`);
    if (
      !Number.isFinite(date.getTime()) ||
      date.toISOString().slice(0, 10) !== dateKey
    ) {
      return null;
    }

    let seed = 2166136261;
    for (const character of dateKey) {
      seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
    }

    return {
      date: dateKey,
      seed,
      levelId: (seed % LEVEL_CONFIGS.length) + 1,
    };
  }

  function createDailyChallengeRecord(dateKey) {
    const definition = createDailyChallengeDefinition(dateKey);
    if (!definition) {
      throw new Error(`Invalid daily challenge date: ${dateKey}`);
    }

    return {
      ...definition,
      completed: false,
      attempts: 0,
      hintsUsed: 0,
      bestScore: 0,
      bestStars: 0,
    };
  }

  function normalizeDailyChallenge(saved, today) {
    const challenge = createDailyChallengeRecord(today);
    if (
      !saved ||
      typeof saved !== "object" ||
      saved.date !== challenge.date ||
      saved.seed !== challenge.seed ||
      saved.levelId !== challenge.levelId
    ) {
      return challenge;
    }

    const safeCount = (value) =>
      Number.isSafeInteger(value) && value >= 0 ? value : 0;
    return {
      ...challenge,
      completed: saved.completed === true,
      attempts: safeCount(saved.attempts),
      hintsUsed: safeCount(saved.hintsUsed),
      bestScore: safeCount(saved.bestScore),
      bestStars: Math.min(3, safeCount(saved.bestStars)),
    };
  }

  function normalizeStatistics(saved, completedLevels) {
    const statistics =
      saved && typeof saved === "object" && !Array.isArray(saved)
        ? saved
        : {};
    const bestPerformanceByLevel = {};
    const savedPerformance =
      statistics.bestPerformanceByLevel &&
      typeof statistics.bestPerformanceByLevel === "object" &&
      !Array.isArray(statistics.bestPerformanceByLevel)
        ? statistics.bestPerformanceByLevel
        : {};

    for (const level of LEVEL_CONFIGS) {
      const performance = savedPerformance[level.id];
      if (
        performance &&
        typeof performance === "object" &&
        Number.isSafeInteger(performance.stars) &&
        performance.stars >= 1 &&
        performance.stars <= 3
      ) {
        bestPerformanceByLevel[level.id] = {
          stars: performance.stars,
          score:
            Number.isSafeInteger(performance.score) && performance.score >= 0
              ? performance.score
              : 0,
          timeRemaining:
            Number.isFinite(performance.timeRemaining) &&
            performance.timeRemaining >= 0
              ? performance.timeRemaining
              : 0,
          hintsUsed:
            Number.isSafeInteger(performance.hintsUsed) &&
            performance.hintsUsed >= 0
              ? performance.hintsUsed
              : 0,
          difficultyMode: Object.hasOwn(
            DIFFICULTY_MODIFIERS,
            performance.difficultyMode,
          )
            ? performance.difficultyMode
            : "NORMAL",
        };
      } else if (completedLevels.includes(level.id)) {
        bestPerformanceByLevel[level.id] = {
          stars: 1,
          score: 0,
          timeRemaining: 0,
          hintsUsed: 0,
          difficultyMode: "NORMAL",
        };
      }
    }

    const totalStarsEarned = Object.values(bestPerformanceByLevel).reduce(
      (total, performance) => total + performance.stars,
      0,
    );
    const safeCount = (value, fallback = 0) =>
      Number.isSafeInteger(value) && value >= 0 ? value : fallback;

    return {
      totalLevelsCompleted: safeCount(
        statistics.totalLevelsCompleted,
        completedLevels.length,
      ),
      totalAttempts: safeCount(statistics.totalAttempts),
      totalSuccessfulConnections: safeCount(
        statistics.totalSuccessfulConnections,
      ),
      totalHintsUsed: safeCount(statistics.totalHintsUsed),
      totalStarsEarned: safeCount(statistics.totalStarsEarned, totalStarsEarned),
      bestPerformanceByLevel,
    };
  }

  function readSaveData() {
    const today = getUtcDateKey();
    const defaults = {
      unlockedLevels: [1],
      completedLevels: [],
      achievements: [],
      bestScore: 0,
      soundEnabled: true,
      musicEnabled: true,
      masterVolume: 0.7,
      displayScale: 1,
      difficultyMode: "NORMAL",
      statistics: createEmptyStatistics(),
      dailyChallengeCompletions: 0,
      dailyChallenge: createDailyChallengeRecord(today),
    };

    try {
      const savedText = window.localStorage.getItem(SAVE_KEY);
      if (!savedText) {
        return defaults;
      }

      const saved = JSON.parse(savedText);
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        throw new Error("Saved game data must be an object.");
      }

      const validIds = new Set(LEVEL_CONFIGS.map((level) => level.id));
      const savedCompleted = new Set(
        Array.isArray(saved.completedLevels)
          ? saved.completedLevels.filter((id) => validIds.has(id))
          : [],
      );
      const completedLevels = [];
      for (const level of LEVEL_CONFIGS) {
        if (!savedCompleted.has(level.id)) {
          break;
        }
        completedLevels.push(level.id);
      }
      const unlockedLevels = LEVEL_CONFIGS
        .filter((level) => level.id <= completedLevels.length + 1)
        .map((level) => level.id);
      const achievements = new Set(
        Array.isArray(saved.achievements)
          ? saved.achievements.filter((id) => ACHIEVEMENT_IDS.has(id))
          : [],
      );
      if (completedLevels.length > 0) {
        achievements.add("first-connection");
      }
      for (const levelId of completedLevels) {
        achievements.add(LEVEL_ACHIEVEMENTS[levelId]);
      }
      const statistics = normalizeStatistics(
        saved.statistics,
        completedLevels,
      );
      const dailyChallenge = normalizeDailyChallenge(
        saved.dailyChallenge,
        today,
      );

      return {
        unlockedLevels: unlockedLevels.sort((a, b) => a - b),
        completedLevels: completedLevels.sort((a, b) => a - b),
        achievements: [...achievements],
        bestScore:
          Number.isFinite(saved.bestScore) && saved.bestScore >= 0
            ? Math.floor(saved.bestScore)
            : 0,
        soundEnabled:
          typeof saved.soundEnabled === "boolean" ? saved.soundEnabled : true,
        musicEnabled:
          typeof saved.musicEnabled === "boolean" ? saved.musicEnabled : true,
        masterVolume:
          Number.isFinite(saved.masterVolume) &&
          saved.masterVolume >= 0 &&
          saved.masterVolume <= 1
            ? saved.masterVolume
            : 0.7,
        displayScale: DISPLAY_SCALE_OPTIONS.includes(saved.displayScale)
          ? saved.displayScale
          : 1,
        difficultyMode: Object.hasOwn(DIFFICULTY_MODIFIERS, saved.difficultyMode)
          ? saved.difficultyMode
          : "NORMAL",
        statistics,
        dailyChallengeCompletions:
          Number.isSafeInteger(saved.dailyChallengeCompletions) &&
          saved.dailyChallengeCompletions >= 0
            ? saved.dailyChallengeCompletions
            : 0,
        dailyChallenge,
      };
    } catch (error) {
      console.warn("Unable to load saved game data; using defaults.", error);
      return defaults;
    }
  }

  function saveGameData() {
    try {
      window.localStorage.setItem(
        SAVE_KEY,
        JSON.stringify({
          unlockedLevels: gameState.unlockedLevels,
          completedLevels: gameState.completedLevels,
          achievements: gameState.achievements,
          bestScore,
          soundEnabled: gameState.soundEnabled,
          musicEnabled: gameState.musicEnabled,
          masterVolume: gameState.masterVolume,
          displayScale: gameState.displayScale,
          difficultyMode: gameState.difficultyMode,
          statistics: gameState.statistics,
          dailyChallengeCompletions:
            gameState.dailyChallengeCompletions,
          dailyChallenge: gameState.dailyChallenge,
        }),
      );
    } catch (error) {
      console.warn("Unable to save game data.", error);
    }
  }

  function applyDisplayScale() {
    gameStage?.style.setProperty(
      "--display-scale",
      String(gameState.displayScale),
    );
  }

  function setDisplayScale(scale) {
    const value = Number(scale);
    if (!DISPLAY_SCALE_OPTIONS.includes(value)) {
      return false;
    }

    gameState.displayScale = value;
    applyDisplayScale();
    saveGameData();
    return true;
  }

  function awardAchievement(achievementId) {
    const achievement = ACHIEVEMENTS.find(({ id }) => id === achievementId);
    if (!achievement || gameState.achievements.includes(achievementId)) {
      return false;
    }

    gameState.achievements.push(achievementId);
    saveGameData();
    playAudioCue("achievement");
    const target = currentNodes.find((node) => node.type === "target");
    emitEffectParticles(
      target?.x ?? WIDTH / 2,
      target?.y ?? HEIGHT / 2,
      24,
      getEnvironmentTheme().coralAccent,
      58,
    );
    window.reefHud?.notify(
      "achievement-unlocked",
      `Achievement unlocked: ${achievement.title}.`,
      4800,
    );
    return true;
  }

  function applyMasterVolume() {
    if (!audioContext || !masterAudioGain) {
      return;
    }

    masterAudioGain.gain.setTargetAtTime(
      gameState.masterVolume,
      audioContext.currentTime,
      0.035,
    );
  }

  function startAmbientMusic() {
    if (
      !audioContext ||
      !musicAudioGain ||
      audioContext.state !== "running" ||
      !gameState.musicEnabled ||
      musicSources.length > 0
    ) {
      return;
    }

    const now = audioContext.currentTime;
    musicAudioGain.gain.cancelScheduledValues(now);
    musicAudioGain.gain.setTargetAtTime(0.065, now, 0.8);

    for (const [frequency, waveform, volume] of [
      [110, "sine", 0.18],
      [164.81, "triangle", 0.12],
      [220, "sine", 0.08],
    ]) {
      const oscillator = audioContext.createOscillator();
      const voiceGain = audioContext.createGain();
      oscillator.type = waveform;
      oscillator.frequency.value = frequency;
      voiceGain.gain.value = volume;
      oscillator.connect(voiceGain);
      voiceGain.connect(musicAudioGain);
      oscillator.onended = () => {
        oscillator.disconnect();
        voiceGain.disconnect();
      };
      oscillator.start(now);
      musicSources.push(oscillator);
    }

    if (ambientNoiseBuffer) {
      const source = audioContext.createBufferSource();
      const filter = audioContext.createBiquadFilter();
      const noiseGain = audioContext.createGain();
      source.buffer = ambientNoiseBuffer;
      source.loop = true;
      filter.type = "lowpass";
      filter.frequency.value = 310;
      filter.Q.value = 0.55;
      noiseGain.gain.value = 0.12;
      source.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(musicAudioGain);
      source.onended = () => {
        source.disconnect();
        filter.disconnect();
        noiseGain.disconnect();
      };
      source.start(now);
      musicSources.push(source);
    }

    const swell = audioContext.createOscillator();
    const swellGain = audioContext.createGain();
    swell.frequency.value = 0.09;
    swellGain.gain.value = 0.018;
    swell.connect(swellGain);
    swellGain.connect(musicAudioGain.gain);
    swell.onended = () => {
      swell.disconnect();
      swellGain.disconnect();
    };
    swell.start(now);
    musicSources.push(swell);
  }

  function stopAmbientMusic() {
    if (!audioContext || !musicAudioGain || musicSources.length === 0) {
      return;
    }

    const now = audioContext.currentTime;
    musicAudioGain.gain.cancelScheduledValues(now);
    musicAudioGain.gain.setTargetAtTime(0, now, 0.045);
    const sources = musicSources;
    musicSources = [];
    for (const source of sources) {
      source.stop(now + 0.18);
    }
  }

  function activateAudio() {
    const AudioContextConstructor =
      window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      if (!audioUnavailableWarningShown) {
        console.warn("Web Audio is unavailable; audio settings remain saved.");
        audioUnavailableWarningShown = true;
      }
      return false;
    }

    try {
      if (!audioContext) {
        audioContext = new AudioContextConstructor();
        const noiseLength = Math.floor(audioContext.sampleRate * 2);
        ambientNoiseBuffer = audioContext.createBuffer(
          1,
          noiseLength,
          audioContext.sampleRate,
        );
        const noiseSamples = ambientNoiseBuffer.getChannelData(0);
        for (let index = 0; index < noiseSamples.length; index += 1) {
          const edgeFade = Math.min(1, index / 256, (noiseSamples.length - index - 1) / 256);
          noiseSamples[index] = (Math.random() * 2 - 1) * edgeFade;
        }
        masterAudioGain = audioContext.createGain();
        musicAudioGain = audioContext.createGain();
        soundEffectsGain = audioContext.createGain();
        musicAudioGain.connect(masterAudioGain);
        soundEffectsGain.connect(masterAudioGain);
        masterAudioGain.connect(audioContext.destination);
        applyMasterVolume();
      }

      if (audioContext.state !== "running") {
        audioContext
          .resume()
          .then(() => {
            if (gameState.musicEnabled) {
              startAmbientMusic();
            }
          })
          .catch((error) => {
            console.warn("Unable to resume game audio.", error);
          });
      } else if (gameState.musicEnabled) {
        startAmbientMusic();
      }
      return true;
    } catch (error) {
      console.warn("Unable to initialize game audio.", error);
      return false;
    }
  }

  function playAudioCue(cueName) {
    if (
      !gameState.soundEnabled ||
      !audioContext ||
      audioContext.state !== "running" ||
      !soundEffectsGain
    ) {
      return false;
    }

    const notes = AUDIO_CUES[cueName];
    if (!notes) {
      return false;
    }

    for (const note of notes) {
      const oscillator = audioContext.createOscillator();
      const noteGain = audioContext.createGain();
      const start = audioContext.currentTime + (note.delay || 0);
      const end = start + note.duration;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(note.frequency, start);
      if (note.endFrequency) {
        oscillator.frequency.exponentialRampToValueAtTime(note.endFrequency, end);
      }
      noteGain.gain.setValueAtTime(0.0001, start);
      noteGain.gain.exponentialRampToValueAtTime(note.volume, start + 0.012);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, end);
      oscillator.connect(noteGain);
      noteGain.connect(soundEffectsGain);
      oscillator.onended = () => {
        oscillator.disconnect();
        noteGain.disconnect();
      };
      oscillator.start(start);
      oscillator.stop(end + 0.01);
    }
    return true;
  }

  function startLevel(levelId) {
    if (!gameState.unlockedLevels.includes(levelId)) {
      return false;
    }

    return loadLevel(levelId);
  }

  function getDifficultySettings(level) {
    const modifiers = DIFFICULTY_MODIFIERS[gameState.difficultyMode];
    const baseReserve = Number.isFinite(level.chargeReserve)
      ? level.chargeReserve
      : null;
    const reserveAdjustment =
      baseReserve === null ||
      (gameState.difficultyMode === "HARD" && level.id !== 5)
        ? 0
        : modifiers.reserveBonus;

    return {
      timer: level.timerEnabled
        ? Math.round(level.timeLimit * modifiers.timerMultiplier)
        : level.timeLimit,
      reserve:
        baseReserve === null
          ? null
          : Math.max(0, baseReserve + reserveAdjustment),
    };
  }

  function animateLevelTransition() {
    if (reducedMotionPreference?.matches) {
      return;
    }

    levelTransitionAnimation?.cancel();
    levelHeadingAnimation?.cancel();
    if (typeof canvas.animate === "function") {
      levelTransitionAnimation = canvas.animate(
        [
          { opacity: 0.72, filter: "brightness(0.82) saturate(0.88)" },
          { opacity: 1, filter: "brightness(1) saturate(1)" },
        ],
        { duration: 420, easing: "ease-out" },
      );
    }

    const levelHeading = document.querySelector(".level-heading-copy");
    if (levelHeading && typeof levelHeading.animate === "function") {
      levelHeadingAnimation = levelHeading.animate(
        [
          { opacity: 0.55, transform: "translateY(5px)" },
          { opacity: 1, transform: "translateY(0)" },
        ],
        { duration: 320, easing: "ease-out" },
      );
    }
  }

  function ensureCurrentDailyChallenge() {
    const today = getUtcDateKey();
    if (gameState.dailyChallenge?.date !== today) {
      gameState.dailyChallenge = createDailyChallengeRecord(today);
      saveGameData();
    }
    return gameState.dailyChallenge;
  }

  function startDailyChallenge() {
    const challenge = ensureCurrentDailyChallenge();
    return loadLevel(challenge.levelId, "DAILY");
  }

  function loadLevel(levelId, mode = "CAMPAIGN") {
    const level = LEVEL_CONFIGS.find((configuration) => configuration.id === levelId);
    if (
      !level ||
      !["CAMPAIGN", "DAILY"].includes(mode) ||
      (mode === "CAMPAIGN" && !gameState.unlockedLevels.includes(levelId))
    ) {
      return false;
    }
    if (mode === "DAILY") {
      const challenge = ensureCurrentDailyChallenge();
      if (challenge.levelId !== levelId) {
        return false;
      }
    }

    gameState.currentLevel = level.id;
    gameState.activeMode = mode;
    gameState.activeDifficultyMode = gameState.difficultyMode;
    gameState.currentScreen = SCREEN_STATES.PLAYING;
    gameState.score = 0;
    const difficulty = getDifficultySettings(level);
    gameState.timer = difficulty.timer;
    gameState.initialTimer = difficulty.timer;
    gameState.levelElapsedTime = 0;
    gameState.pressure = level.initialPressure;
    gameState.pressureUnsafeTime = 0;
    gameState.sterilizationProgress = 0;
    gameState.maxChargeReserve = difficulty.reserve;
    gameState.chargeReserve = gameState.maxChargeReserve;
    gameState.hintsUsedThisLevel = 0;
    gameState.comboCount = 0;
    gameState.earnedStars = 0;
    gameState.selectedNode = null;
    currentNodes = level.nodeConfiguration.nodes.map(createNode);
    currentRails = createLevelRails(level, currentNodes);
    currentBarriers = createLevelBarriers(level, currentRails);
    if (backgroundCacheLevel !== level.id) {
      refreshBackgroundCache();
    }
    for (const particle of effectParticles) {
      particle.active = false;
    }
    effectParticleCursor = 0;
    updateTidalBarriers();
    dragSession = null;
    keyboardFocusNodeId = null;
    gameState.totalRails = currentRails.length;
    gameState.activeConnections = 0;
    gameState.connectionStartNodeId = null;
    gameState.connectionDestinationNodeId = null;
    gameState.networkStatus = "READY";
    pendingStartNodeId = null;
    invalidNodeIds.clear();
    invalidHighlightTime = 0;
    hoveredNodeId = null;
    canvas.style.cursor = "default";
    gameState.isRunning = true;
    gameState.isPaused = false;
    gameState.gameOver = false;
    gameState.isVictory = false;
    if (mode === "DAILY") {
      gameState.dailyChallenge.attempts += 1;
    } else {
      gameState.statistics.totalAttempts += 1;
    }
    saveGameData();
    requestAnimationFrame(() => canvas.focus({ preventScroll: true }));
    animateLevelTransition();
    window.reefHud?.notify("level-guidance", level.objective, 4500);
    return true;
  }

  function setDifficultyMode(mode) {
    if (!Object.hasOwn(DIFFICULTY_MODIFIERS, mode)) {
      return false;
    }

    gameState.difficultyMode = mode;
    saveGameData();
    return true;
  }

  function getContextualHint() {
    const level = LEVEL_CONFIGS[gameState.currentLevel - 1];
    const requirements = level.completionRequirements;
    const hints = [];
    const source = currentNodes.find((node) => node.type === "source");
    const regulator = currentNodes.find(
      (node) => node.type === "regulator" || node.type === "filter",
    );
    const target = currentNodes.find((node) => node.type === "target");
    const closedBarrier = currentBarriers.find((barrier) => !barrier.open);

    if (closedBarrier) {
      hints.push(
        `Tidal gate ${closedBarrier.id} is closed. Wait for its OPEN indicator before using its rail.`,
      );
    }
    if (requirements.matchingChargeOnly) {
      hints.push(
        `Match charge types on the route; ${gameState.chargeReserve} reserve unit(s) remain.`,
      );
    }
    if (requirements.pressureRange && regulator) {
      hints.push(
        `Keep ${regulator.id} on the powered route to help hold pressure in the safe range.`,
      );
    }
    if (
      source &&
      gameState.activeConnections < requirements.requiredConnections
    ) {
      const nextRail = currentRails.find(
        (rail) =>
          !rail.active &&
          !rail.blocked &&
          (rail.startNodeId === source.id || rail.endNodeId === source.id),
      );
      if (nextRail) {
        const nextNodeId =
          nextRail.startNodeId === source.id
            ? nextRail.endNodeId
            : nextRail.startNodeId;
        hints.push(
          `Begin at ${source.id}; its available rail leads to ${nextNodeId}.`,
        );
      } else if (target) {
        hints.push(
          `Build a continuous route from ${source.id} to ${target.id} using only the drawn rails.`,
        );
      }
    }
    if (gameState.activeConnections >= requirements.requiredConnections) {
      hints.push(
        "Keep the required connections active while sterilization advances to its target.",
      );
    } else {
      hints.push(
        `${requirements.requiredConnections - gameState.activeConnections} more connection(s) are needed before the network can stabilize.`,
      );
    }
    if (level.timerEnabled && gameState.timer <= 30) {
      hints.push("Time is short; avoid disconnecting a working route unless necessary.");
    }

    const index = Math.min(gameState.hintsUsedThisLevel, hints.length - 1);
    return hints[index] || "Follow the mission objective and inspect the active rails.";
  }

  function requestHint() {
    if (
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning
    ) {
      return false;
    }

    const hintLimit =
      DIFFICULTY_MODIFIERS[gameState.activeDifficultyMode].hintLimit;
    if (gameState.hintsUsedThisLevel >= hintLimit) {
      window.reefHud?.notify(
        "hint-limit",
        `No hints remain on ${gameState.activeDifficultyMode.toLowerCase()} mode.`,
      );
      return false;
    }

    const hint = getContextualHint();
    gameState.hintsUsedThisLevel += 1;
    if (gameState.activeMode === "DAILY") {
      gameState.dailyChallenge.hintsUsed += 1;
    } else {
      gameState.statistics.totalHintsUsed += 1;
    }
    saveGameData();
    window.reefHud?.notify(
      "hint-provided",
      `HINT ${gameState.hintsUsedThisLevel}/${hintLimit}: ${hint}`,
      5600,
    );
    window.reefHud?.update();
    return true;
  }

  function getHintStatus() {
    const hintLimit =
      DIFFICULTY_MODIFIERS[gameState.activeDifficultyMode].hintLimit;
    return {
      used: gameState.hintsUsedThisLevel,
      limit: hintLimit,
      remaining: Math.max(0, hintLimit - gameState.hintsUsedThisLevel),
    };
  }

  function setMusicEnabled(enabled) {
    if (typeof enabled !== "boolean") {
      return false;
    }

    gameState.musicEnabled = enabled;
    if (enabled) {
      if (audioContext?.state === "running") {
        startAmbientMusic();
      }
    } else {
      stopAmbientMusic();
    }
    saveGameData();
    return true;
  }

  function setMasterVolume(volume, persist = true) {
    if (!Number.isFinite(volume)) {
      return false;
    }

    gameState.masterVolume = Math.min(1, Math.max(0, volume));
    applyMasterVolume();
    if (persist) {
      saveGameData();
    }
    window.reefHud?.update();
    return true;
  }

  function calculateLevelStars(level) {
    const requiredConnections = level.completionRequirements.requiredConnections;
    const extraConnections = Math.max(
      0,
      gameState.activeConnections - requiredConnections,
    );
    const timeRatio = level.timerEnabled
      ? gameState.timer / Math.max(1, gameState.initialTimer)
      : 1;
    let stars = 1;

    if (gameState.hintsUsedThisLevel <= 1 && extraConnections <= 1) {
      stars = 2;
    }
    if (
      gameState.hintsUsedThisLevel === 0 &&
      extraConnections === 0 &&
      timeRatio >= 0.2
    ) {
      stars = 3;
    }

    return stars;
  }

  function recordCampaignCompletion(level, stars) {
    const performance = {
      stars,
      score: gameState.score,
      timeRemaining: Math.max(0, gameState.timer),
      hintsUsed: gameState.hintsUsedThisLevel,
      difficultyMode: gameState.activeDifficultyMode,
    };
    const previous =
      gameState.statistics.bestPerformanceByLevel[level.id] || null;

    gameState.statistics.totalLevelsCompleted += 1;
    gameState.statistics.totalStarsEarned += stars;
    if (
      !previous ||
      performance.stars > previous.stars ||
      (performance.stars === previous.stars &&
        (performance.score > previous.score ||
          (performance.score === previous.score &&
            (performance.hintsUsed < previous.hintsUsed ||
              (performance.hintsUsed === previous.hintsUsed &&
                performance.timeRemaining > previous.timeRemaining)))))
    ) {
      gameState.statistics.bestPerformanceByLevel[level.id] = performance;
    }
  }

  function completeDailyChallenge(stars) {
    const challenge = gameState.dailyChallenge;
    if (!challenge.completed) {
      gameState.dailyChallengeCompletions += 1;
    }
    challenge.completed = true;
    challenge.bestScore = Math.max(challenge.bestScore, gameState.score);
    challenge.bestStars = Math.max(challenge.bestStars, stars);
    gameState.currentScreen = SCREEN_STATES.DAILY_COMPLETE;
    gameState.isRunning = false;
    gameState.isPaused = false;
    gameState.isVictory = false;
    gameState.networkStatus = "DAILY CHALLENGE COMPLETE";
    saveGameData();
  }

  function resetProgress() {
    const firstLevel = LEVEL_CONFIGS[0];
    gameState.currentScreen = SCREEN_STATES.MAIN_MENU;
    gameState.currentLevel = firstLevel.id;
    gameState.activeMode = "CAMPAIGN";
    gameState.activeDifficultyMode = gameState.difficultyMode;
    gameState.unlockedLevels = [firstLevel.id];
    gameState.completedLevels = [];
    gameState.achievements = [];
    gameState.statistics = createEmptyStatistics();
    gameState.score = 0;
    gameState.timer = 0;
    gameState.initialTimer = 0;
    gameState.levelElapsedTime = 0;
    gameState.pressure = firstLevel.initialPressure;
    gameState.pressureUnsafeTime = 0;
    gameState.sterilizationProgress = 0;
    gameState.chargeReserve = null;
    gameState.maxChargeReserve = null;
    gameState.selectedNode = null;
    currentNodes = [];
    currentRails = [];
    currentBarriers = [];
    dragSession = null;
    keyboardFocusNodeId = null;
    gameState.totalRails = 0;
    gameState.activeConnections = 0;
    gameState.connectionStartNodeId = null;
    gameState.connectionDestinationNodeId = null;
    gameState.networkStatus = "STANDBY";
    gameState.hintsUsedThisLevel = 0;
    gameState.comboCount = 0;
    gameState.earnedStars = 0;
    pendingStartNodeId = null;
    invalidNodeIds.clear();
    invalidHighlightTime = 0;
    hoveredNodeId = null;
    if (canvas) {
      canvas.style.cursor = "default";
    }
    gameState.isRunning = false;
    gameState.isPaused = false;
    gameState.gameOver = false;
    gameState.isVictory = false;
    bestScore = 0;
    saveGameData();
  }

  function pauseGame() {
    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      return false;
    }

    gameState.currentScreen = SCREEN_STATES.PAUSED;
    gameState.isRunning = false;
    gameState.isPaused = true;
    requestAnimationFrame(() =>
      document
        .querySelector("#pauseOverlay [data-action='resume-game']")
        ?.focus(),
    );
    return true;
  }

  function resumeGame() {
    if (gameState.currentScreen !== SCREEN_STATES.PAUSED || !gameState.isPaused) {
      return false;
    }

    gameState.currentScreen = SCREEN_STATES.PLAYING;
    gameState.isRunning = true;
    gameState.isPaused = false;
    requestAnimationFrame(() => canvas.focus({ preventScroll: true }));
    return true;
  }

  function completeLevel() {
    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      return false;
    }
    if (!isLevelObjectiveComplete()) {
      return false;
    }

    playAudioCue("complete");
    const level = LEVEL_CONFIGS[gameState.currentLevel - 1];
    const finalLevelId = LEVEL_CONFIGS[LEVEL_CONFIGS.length - 1].id;
    const isFinalCampaignCompletion =
      gameState.activeMode === "CAMPAIGN" && gameState.currentLevel === finalLevelId;
    const target = currentNodes.find((node) => node.type === "target");
    const theme = getEnvironmentTheme();
    emitEffectParticles(
      target?.x ?? WIDTH / 2,
      target?.y ?? HEIGHT / 2,
      isFinalCampaignCompletion ? 56 : 38,
      theme.coralAccent,
      isFinalCampaignCompletion ? 105 : 76,
    );
    if (isFinalCampaignCompletion) {
      playAudioCue("victory");
      emitEffectParticles(WIDTH / 2, HEIGHT / 2, 44, theme.coral, 130);
    }
    gameState.earnedStars = calculateLevelStars(level);
    const timeBonus = level.timerEnabled ? Math.floor(gameState.timer * 5) : 0;
    const chargeBonus = Math.max(0, gameState.chargeReserve || 0) * 10;
    gameState.score += timeBonus + chargeBonus;
    gameState.score = Math.floor(gameState.score);

    if (gameState.activeMode === "DAILY") {
      completeDailyChallenge(gameState.earnedStars);
      return true;
    }

    awardAchievement(LEVEL_ACHIEVEMENTS[gameState.currentLevel]);
    recordCampaignCompletion(level, gameState.earnedStars);
    if (!gameState.completedLevels.includes(gameState.currentLevel)) {
      gameState.completedLevels.push(gameState.currentLevel);
      gameState.completedLevels.sort((a, b) => a - b);
    }
    unlockNextLevel();
    bestScore = Math.max(bestScore, gameState.score);
    gameState.isRunning = false;
    gameState.isPaused = false;
    gameState.networkStatus =
      gameState.currentLevel === LEVEL_CONFIGS.length
        ? "REEF RESTORED"
        : "SECTOR COMPLETE";

    if (gameState.currentLevel === finalLevelId) {
      gameState.currentScreen = SCREEN_STATES.FINAL_VICTORY;
      gameState.isVictory = true;
    } else {
      gameState.currentScreen = SCREEN_STATES.LEVEL_COMPLETE;
    }

    saveGameData();
    return true;
  }

  function resetLevel() {
    return loadLevel(gameState.currentLevel, gameState.activeMode);
  }

  function returnToMenu() {
    showScreen(SCREEN_STATES.MAIN_MENU);
    gameState.activeMode = "CAMPAIGN";
    gameState.selectedNode = null;
    gameState.gameOver = false;
    gameState.isVictory = false;
  }

  function showScreen(screen) {
    const navigableScreens = [
      SCREEN_STATES.MAIN_MENU,
      SCREEN_STATES.LEVEL_SELECT,
      SCREEN_STATES.HOW_TO_PLAY,
      SCREEN_STATES.DAILY_CHALLENGE,
      SCREEN_STATES.SETTINGS,
      SCREEN_STATES.CREDITS,
      SCREEN_STATES.PROGRESS,
    ];
    if (!navigableScreens.includes(screen)) {
      return false;
    }

    gameState.currentScreen = screen;
    gameState.activeMode = "CAMPAIGN";
    gameState.isRunning = false;
    gameState.isPaused = false;
    hoveredNodeId = null;
    keyboardFocusNodeId = null;
    if (canvas) {
      canvas.style.cursor = "default";
    }
    return true;
  }

  function unlockNextLevel() {
    const nextLevelId = gameState.currentLevel + 1;
    const prerequisitesComplete = LEVEL_CONFIGS
      .filter((level) => level.id < gameState.currentLevel)
      .every((level) => gameState.completedLevels.includes(level.id));
    if (
      !gameState.completedLevels.includes(gameState.currentLevel) ||
      !prerequisitesComplete ||
      !LEVEL_CONFIGS.some((level) => level.id === nextLevelId) ||
      gameState.unlockedLevels.includes(nextLevelId)
    ) {
      return false;
    }

    gameState.unlockedLevels.push(nextLevelId);
    gameState.unlockedLevels.sort((a, b) => a - b);
    saveGameData();
    return true;
  }

  function setSoundEnabled(enabled) {
    if (typeof enabled !== "boolean") {
      return false;
    }

    gameState.soundEnabled = enabled;
    saveGameData();
    return true;
  }

  function update(deltaTime) {
    const safeDelta = Number.isFinite(deltaTime) ? Math.max(0, deltaTime) : 0;
    const frameTime = Math.min(safeDelta, MAX_DELTA_TIME);
    const paused = gameState.currentScreen === SCREEN_STATES.PAUSED;
    const movementDelta = reducedMotionPreference?.matches ? 0 : frameTime;
    if (!paused) {
      visualTime += movementDelta;
    }

    const gameplayActive =
      gameState.currentScreen === SCREEN_STATES.PLAYING && gameState.isRunning;
    let poweredPath = [];
    if (gameplayActive) {
      const level = LEVEL_CONFIGS[gameState.currentLevel - 1];
      gameState.levelElapsedTime += frameTime;
      updateTidalBarriers();
      const requirements = level.completionRequirements;
      if (requirements.sourceTargetPath || requirements.pressureRange) {
        poweredPath = getPoweredNodePath();
      }

      if (level.timerEnabled) {
        gameState.timer = Math.max(0, gameState.timer - frameTime);
        if (gameState.timer === 0) {
          finishGame("time");
        }
      }
    }

    if (!paused) {
      for (const particle of particles) {
        particle.y -= particle.speed * movementDelta;
        particle.x += Math.sin(visualTime * particle.drift + particle.phase) *
          particle.driftStrength *
          movementDelta;

        if (particle.y < -4) {
          particle.y = HEIGHT + 4;
          particle.x = Math.random() * WIDTH;
        }

        if (particle.x < -4) {
          particle.x = WIDTH + 4;
        } else if (particle.x > WIDTH + 4) {
          particle.x = -4;
        }
      }
      updateBubbles(movementDelta, frameTime);
      updateEffectParticles(frameTime, movementDelta);
    }

    if (gameplayActive) {
      updateNodeMovement(frameTime);
      for (const rail of currentRails) {
        updateRail(rail, frameTime);
      }
    }

    if (gameState.currentScreen === SCREEN_STATES.PLAYING && gameState.isRunning) {
      updatePressureMechanic(frameTime, poweredPath);
      if (gameState.currentScreen === SCREEN_STATES.PLAYING && gameState.isRunning) {
        updateSterilization(frameTime, poweredPath);
      }
    }

    if (gameplayActive && invalidHighlightTime > 0) {
      invalidHighlightTime = Math.max(0, invalidHighlightTime - frameTime);
      if (invalidHighlightTime === 0) {
        invalidNodeIds.clear();
      }
    }
  }

  function getPoweredNodePath() {
    const source = currentNodes.find((node) => node.type === "source");
    const target = currentNodes.find((node) => node.type === "target");
    if (!source || !target) {
      return [];
    }

    const previousNode = new Map([[source.id, null]]);
    const queue = [source.id];
    for (let queueIndex = 0; queueIndex < queue.length; queueIndex += 1) {
      const currentId = queue[queueIndex];
      if (currentId === target.id) {
        const path = [];
        for (let nodeId = currentId; nodeId !== null; nodeId = previousNode.get(nodeId)) {
          path.unshift(nodeId);
        }
        return path;
      }

      for (const rail of currentRails) {
        if (!rail.active || rail.blocked || !rail.energyFlow) {
          continue;
        }
        const nextId =
          rail.startNodeId === currentId
            ? rail.endNodeId
            : rail.endNodeId === currentId
              ? rail.startNodeId
              : null;
        if (nextId && !previousNode.has(nextId)) {
          previousNode.set(nextId, currentId);
          queue.push(nextId);
        }
      }
    }
    return [];
  }

  function isPressureWithinRange(level = getCurrentLevelConfiguration()) {
    const range = level.completionRequirements.pressureRange;
    return !range || (gameState.pressure >= range[0] && gameState.pressure <= range[1]);
  }

  function areRequiredBarriersOpen(level = getCurrentLevelConfiguration()) {
    return (
      !level.completionRequirements.barriersMustBeOpen ||
      (currentBarriers.length > 0 && currentBarriers.every((barrier) => barrier.open))
    );
  }

  function isNetworkReadyForSterilization(poweredPath) {
    const level = getCurrentLevelConfiguration();
    const requirements = level.completionRequirements;
    if (gameState.activeConnections < requirements.requiredConnections) {
      gameState.networkStatus = "CONNECT MORE RAILS";
      return false;
    }

    if (
      requirements.minimumChargeReserve !== undefined &&
      gameState.chargeReserve < requirements.minimumChargeReserve
    ) {
      gameState.networkStatus = "PRESERVE CHARGE";
      return false;
    }

    if (requirements.sourceTargetPath && poweredPath.length === 0) {
      gameState.networkStatus = currentBarriers.some((barrier) => !barrier.open)
        ? "WAITING FOR TIDE"
        : "COMPLETE THE ROUTE";
      return false;
    }

    if (
      requirements.pressureRange &&
      (!poweredPath.some((nodeId) => currentNodes.find((node) => node.id === nodeId)?.type === "regulator") ||
        !isPressureWithinRange(level))
    ) {
      gameState.networkStatus = "STABILIZE PRESSURE";
      return false;
    }

    if (!areRequiredBarriersOpen(level)) {
      gameState.networkStatus = "WAITING FOR TIDE";
      return false;
    }

    gameState.networkStatus = "STERILIZING";
    return true;
  }

  function isLevelObjectiveComplete() {
    const level = getCurrentLevelConfiguration();
    const requirements = level.completionRequirements;
    const path =
      requirements.sourceTargetPath || requirements.pressureRange
        ? getPoweredNodePath()
        : [];
    return (
      gameState.activeConnections >= requirements.requiredConnections &&
      (requirements.minimumChargeReserve === undefined ||
        gameState.chargeReserve >= requirements.minimumChargeReserve) &&
      gameState.sterilizationProgress >= requirements.sterilizationTarget &&
      (!requirements.sourceTargetPath || path.length > 0) &&
      (!requirements.pressureRange ||
        (path.some((nodeId) => currentNodes.find((node) => node.id === nodeId)?.type === "regulator") &&
          isPressureWithinRange(level))) &&
      areRequiredBarriersOpen(level)
    );
  }

  function updatePressureMechanic(deltaTime, path) {
    const level = getCurrentLevelConfiguration();
    const requirements = level.completionRequirements;
    if (!requirements.pressureRange) {
      return;
    }

    const regulatorOnline = path.some(
      (nodeId) => currentNodes.find((node) => node.id === nodeId)?.type === "regulator",
    );
    const overload = Math.max(
      0,
      gameState.activeConnections - requirements.requiredConnections,
    );

    if (regulatorOnline) {
      const targetPressure = Math.min(
        requirements.pressureRange[1],
        level.initialPressure + overload * 0.04,
      );
      gameState.pressure +=
        (targetPressure - gameState.pressure) * Math.min(1, deltaTime * 0.8);
    } else {
      gameState.pressure -= (0.0025 + overload * 0.008) * deltaTime;
    }
    gameState.pressure = Math.min(1.05, Math.max(0, gameState.pressure));

    if (isPressureWithinRange(level)) {
      gameState.pressureUnsafeTime = 0;
      return;
    }

    gameState.pressureUnsafeTime += deltaTime;
    const failureGrace = requirements.pressureFailureGrace ?? 6;
    if (gameState.pressureUnsafeTime >= failureGrace) {
      finishGame("pressure");
    }
  }

  function updateSterilization(deltaTime, poweredPath) {
    if (!isNetworkReadyForSterilization(poweredPath)) {
      return;
    }

    const level = getCurrentLevelConfiguration();
    const target = level.completionRequirements.sterilizationTarget;
    const previousProgress = gameState.sterilizationProgress;
    gameState.sterilizationProgress = Math.min(
      target,
      previousProgress + level.sterilizationRate * deltaTime,
    );
    gameState.score +=
      (gameState.sterilizationProgress - previousProgress) * 2;

    if (gameState.sterilizationProgress >= target) {
      completeLevel();
    }
  }

  function finishGame(reason) {
    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      return false;
    }

    playAudioCue("failure");
    gameState.currentScreen = SCREEN_STATES.GAME_OVER;
    gameState.isRunning = false;
    gameState.isPaused = false;
    gameState.gameOver = true;
    gameState.networkStatus =
      reason === "pressure" ? "PRESSURE FAILURE" : "TIME EXPIRED";
    gameState.score = Math.floor(gameState.score);
    if (gameState.activeMode === "CAMPAIGN") {
      bestScore = Math.max(bestScore, gameState.score);
    }
    saveGameData();
    window.reefHud?.notify(
      reason === "pressure" ? "pressure-warning" : "dive-failure",
      reason === "pressure"
        ? "Pressure remained outside the safe range for too long."
        : "Dive timer expired. Retry to reconfigure the network.",
    );
    return true;
  }

  function createNode(configuration, index = 0) {
    const chargeType = String(
      configuration.chargeType || configuration.charge || "CYAN",
    ).toUpperCase();
    const palette = CHARGE_PALETTE[chargeType];
    if (!palette) {
      throw new Error(`Unsupported node charge type: ${chargeType}`);
    }

    return {
      id: configuration.id,
      type: configuration.type || "relay",
      x: configuration.x,
      y: configuration.y,
      currentPosition: { x: configuration.x, y: configuration.y },
      originalPosition: { x: configuration.x, y: configuration.y },
      radius: Number.isFinite(configuration.radius) ? configuration.radius : 23,
      chargeType,
      color: palette.color,
      selected: false,
      connected: configuration.connected === true,
      active: configuration.active !== false,
      energyLevel: Number.isFinite(configuration.energyLevel)
        ? Math.min(1, Math.max(0, configuration.energyLevel))
        : 0.65,
      previousPosition: { x: configuration.x, y: configuration.y },
      dragging: false,
      dragInvalid: false,
      dragOffset: { x: 0, y: 0 },
      dragPath: [],
      returnPath: [],
      returning: false,
      scale: 1,
      releaseEffect: 0,
      pulsePhase: index * 0.83,
    };
  }

  function createLevelRails(level, nodes) {
    const nodesById = new Map(nodes.map((node) => [node.id, node]));
    return level.railConfiguration.connections.map(
      ([startNodeId, endNodeId], index) => {
        const pathKey = `${startNodeId}|${endNodeId}`;
        const pathOptions = level.railConfiguration.paths?.[pathKey] || {};
        return createRail(
          {
            ...pathOptions,
            id: pathOptions.id || `L${level.id}-R${String(index + 1).padStart(2, "0")}`,
            startNodeId,
            endNodeId,
            allowedChargeTypes:
              pathOptions.allowedChargeTypes || ALL_CHARGE_TYPES,
          },
          nodesById,
        );
      },
    );
  }

  function createLevelBarriers(level, rails) {
    const barriers = level.barrierConfiguration.barriers.map((configuration) => ({
      ...configuration,
      railKeys: configuration.railKeys.map(([startNodeId, endNodeId]) =>
        [startNodeId, endNodeId].sort().join("|"),
      ),
      open: false,
    }));

    for (const barrier of barriers) {
      for (const railKey of barrier.railKeys) {
        const rail = rails.find(
          (candidate) =>
            [candidate.startNodeId, candidate.endNodeId].sort().join("|") ===
            railKey,
        );
        if (rail) {
          rail.barrierIds.push(barrier.id);
        }
      }
    }
    return barriers;
  }

  function updateTidalBarriers() {
    const barriersById = new Map(currentBarriers.map((barrier) => [barrier.id, barrier]));
    for (const barrier of currentBarriers) {
      const phase =
        (gameState.levelElapsedTime + (barrier.phaseOffset || 0)) % barrier.period;
      barrier.open = phase < barrier.openDuration;
    }

    for (const rail of currentRails) {
      const closedGate = rail.barrierIds.some(
        (barrierId) => !barriersById.get(barrierId)?.open,
      );
      rail.blocked = rail.baseBlocked || closedGate;
      rail.energyFlow = rail.active && !rail.blocked;
    }
    updateNodeConnections();
  }

  function getCurrentLevelConfiguration() {
    return LEVEL_CONFIGS[gameState.currentLevel - 1];
  }

  function createRail(configuration, nodesById) {
    const startNode = nodesById.get(configuration.startNodeId);
    const endNode = nodesById.get(configuration.endNodeId);
    if (!startNode || !endNode) {
      throw new Error(
        `Rail ${configuration.id || "unknown"} references a missing node.`,
      );
    }

    const allowedChargeTypes = Array.isArray(configuration.allowedChargeTypes)
      ? configuration.allowedChargeTypes.map((charge) => String(charge).toUpperCase())
      : ALL_CHARGE_TYPES;
    const controlPoint = configuration.controlPoint
      ? {
          x: configuration.controlPoint.x,
          y: configuration.controlPoint.y,
        }
      : null;
    const rail = {
      id: configuration.id,
      startNodeId: configuration.startNodeId,
      endNodeId: configuration.endNodeId,
      startX: 0,
      startY: 0,
      endX: 0,
      endY: 0,
      width: Number.isFinite(configuration.width) ? configuration.width : 5,
      active: configuration.active === true,
      blocked: configuration.blocked === true,
      baseBlocked: configuration.blocked === true,
      energyFlow: false,
      allowedChargeTypes,
      chargeCost:
        Number.isFinite(configuration.chargeCost) && configuration.chargeCost > 0
          ? configuration.chargeCost
          : 1,
      flowPhase:
        ((configuration.startNodeId.length * 17 +
          configuration.endNodeId.length * 31) %
          100) /
        100,
      barrierIds: [],
      controlPoint,
      controlOffset: controlPoint
        ? {
            x: controlPoint.x - (startNode.x + endNode.x) / 2,
            y: controlPoint.y - (startNode.y + endNode.y) / 2,
          }
        : null,
      activationEffect: 0,
    };
    updateRailGeometry(rail, nodesById);
    return rail;
  }

  function updateRailGeometry(rail, nodesById) {
    const startNode =
      nodesById?.get(rail.startNodeId) ||
      currentNodes.find((node) => node.id === rail.startNodeId);
    const endNode =
      nodesById?.get(rail.endNodeId) ||
      currentNodes.find((node) => node.id === rail.endNodeId);
    if (!startNode || !endNode) {
      return false;
    }

    const dx = endNode.x - startNode.x;
    const dy = endNode.y - startNode.y;
    const distance = Math.hypot(dx, dy);
    if (!distance) {
      return false;
    }

    const directionX = dx / distance;
    const directionY = dy / distance;
    rail.startX =
      startNode.x + directionX * (startNode.radius * startNode.scale + 3);
    rail.startY =
      startNode.y + directionY * (startNode.radius * startNode.scale + 3);
    rail.endX =
      endNode.x - directionX * (endNode.radius * endNode.scale + 3);
    rail.endY =
      endNode.y - directionY * (endNode.radius * endNode.scale + 3);
    if (rail.controlOffset) {
      rail.controlPoint.x =
        (startNode.x + endNode.x) / 2 + rail.controlOffset.x;
      rail.controlPoint.y =
        (startNode.y + endNode.y) / 2 + rail.controlOffset.y;
    }
    return true;
  }

  function getRailById(railId) {
    return currentRails.find((rail) => rail.id === railId) || null;
  }

  function getRailForNodes(startNodeId, endNodeId) {
    return (
      currentRails.find(
        (rail) =>
          (rail.startNodeId === startNodeId && rail.endNodeId === endNodeId) ||
          (rail.startNodeId === endNodeId && rail.endNodeId === startNodeId),
      ) || null
    );
  }

  function updateRail(rail, deltaTime) {
    rail.activationEffect = Math.max(0, rail.activationEffect - deltaTime);
    updateRailGeometry(rail);
  }

  function updateNodeConnections() {
    for (const node of currentNodes) {
      node.connected = currentRails.some(
        (rail) =>
          rail.active &&
          (rail.startNodeId === node.id || rail.endNodeId === node.id),
      );
      node.energyFlowStatus = currentRails.some(
        (rail) =>
          rail.energyFlow &&
          (rail.startNodeId === node.id || rail.endNodeId === node.id),
      )
        ? "FLOWING"
        : node.connected
          ? "GATE CLOSED"
          : "IDLE";
    }
  }

  function updateNetworkStats() {
    gameState.totalRails = currentRails.length;
    gameState.activeConnections = currentRails.filter((rail) => rail.active).length;
  }

  function resetConnectionCombo() {
    gameState.comboCount = 0;
  }

  function connectNodes(startNodeId, endNodeId) {
    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      return false;
    }

    const rail = getRailForNodes(startNodeId, endNodeId);
    if (!rail || rail.active) {
      resetConnectionCombo();
      return false;
    }

    if (rail.blocked) {
      resetConnectionCombo();
      playAudioCue("invalid");
      window.reefHud?.notify("barrier-warning", "Tidal gate closed. Wait for the opening.");
      return false;
    }

    const startNode = currentNodes.find((node) => node.id === startNodeId);
    const endNode = currentNodes.find((node) => node.id === endNodeId);
    const level = getCurrentLevelConfiguration();
    if (!startNode || !endNode) {
      resetConnectionCombo();
      return false;
    }

    if (
      !rail.allowedChargeTypes.includes(startNode.chargeType) ||
      !rail.allowedChargeTypes.includes(endNode.chargeType) ||
      (level.completionRequirements.matchingChargeOnly &&
        startNode.chargeType !== endNode.chargeType &&
        startNode.type !== "filter" &&
        endNode.type !== "filter")
    ) {
      resetConnectionCombo();
      playAudioCue("invalid");
      invalidNodeIds = new Set([startNodeId, endNodeId]);
      invalidHighlightTime = 0.9;
      window.reefHud?.notify(
        "charge-conflict",
        `Charge conflict: ${startNode.chargeType} cannot connect to ${endNode.chargeType}.`,
      );
      return false;
    }

    if (
      gameState.chargeReserve !== null &&
      gameState.chargeReserve < rail.chargeCost
    ) {
      resetConnectionCombo();
      playAudioCue("invalid");
      window.reefHud?.notify("charge-conflict", "Not enough charge reserve for this rail.");
      return false;
    }

    const connectionLimit =
      level.railConfiguration.maxConnectionsPerNode ?? Number.POSITIVE_INFINITY;
    const connectedRailCount = (nodeId) =>
      currentRails.filter(
        (candidate) =>
          candidate.active &&
          (candidate.startNodeId === nodeId || candidate.endNodeId === nodeId),
      ).length;
    if (
      connectedRailCount(startNodeId) >= connectionLimit ||
      connectedRailCount(endNodeId) >= connectionLimit
    ) {
      resetConnectionCombo();
      playAudioCue("invalid");
      window.reefHud?.notify(
        "invalid-movement",
        "Connection limit reached. Disconnect another rail before continuing.",
      );
      return false;
    }

    rail.active = true;
    rail.energyFlow = !rail.blocked;
    rail.activationEffect = 0.9;
    playAudioCue("connect");
    const connectionPoint = getRailPoint(rail, 0.5, railPointScratch);
    emitEffectParticles(
      connectionPoint.x,
      connectionPoint.y,
      14,
      getEnvironmentTheme().activeRail,
      54,
    );
    if (gameState.chargeReserve !== null) {
      gameState.chargeReserve -= rail.chargeCost;
    }
    gameState.comboCount += 1;
    const comboBonus =
      gameState.comboCount >= 2
        ? Math.min(gameState.comboCount, 5) * 25
        : 0;
    gameState.score += 50 + comboBonus;
    gameState.connectionStartNodeId = startNodeId;
    gameState.connectionDestinationNodeId = endNodeId;
    gameState.networkStatus = "CONNECTED";
    updateNodeConnections();
    updateNetworkStats();
    if (gameState.activeMode === "CAMPAIGN") {
      gameState.statistics.totalSuccessfulConnections += 1;
      awardAchievement("first-connection");
    }
    window.reefHud?.notify(
      "connection-success",
      `Connection established: ${startNodeId} → ${endNodeId}.`,
    );
    if (comboBonus > 0) {
      window.reefHud?.notify(
        "connection-combo",
        `${gameState.comboCount}× CURRENT COMBO · +${comboBonus} points.`,
      );
    }
    saveGameData();
    window.reefHud?.update();
    return true;
  }

  function disconnectNodes(railId) {
    const rail = getRailById(railId);
    if (
      !rail ||
      !rail.active ||
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning
    ) {
      return false;
    }

    resetConnectionCombo();
    rail.active = false;
    rail.energyFlow = false;
    rail.activationEffect = 0;
    playAudioCue("disconnect");
    if (gameState.chargeReserve !== null) {
      gameState.chargeReserve = Math.min(
        gameState.maxChargeReserve,
        gameState.chargeReserve + rail.chargeCost,
      );
    }
    gameState.connectionStartNodeId = rail.startNodeId;
    gameState.connectionDestinationNodeId = rail.endNodeId;
    gameState.networkStatus =
      currentRails.some((candidate) => candidate.active)
        ? "NETWORK ACTIVE"
        : "READY";
    updateNodeConnections();
    updateNetworkStats();
    window.reefHud?.notify(
      "connection-disconnected",
      `Connection removed: ${rail.startNodeId} → ${rail.endNodeId}.`,
    );
    window.reefHud?.update();
    return true;
  }

  function reportInvalidConnection(startNodeId, endNodeId, message) {
    resetConnectionCombo();
    playAudioCue("invalid");
    invalidNodeIds = new Set([startNodeId, endNodeId]);
    invalidHighlightTime = 0.9;
    gameState.connectionStartNodeId = startNodeId;
    gameState.connectionDestinationNodeId = endNodeId;
    gameState.networkStatus = "INVALID ROUTE";
    window.reefHud?.notify("invalid-movement", message);
    window.reefHud?.update();
  }

  function registerNodeInput() {
    const stage = canvas.closest(".game-stage");
    canvas.addEventListener("pointerdown", handleNodePointerDown);
    canvas.addEventListener("pointerup", handleNodePointerUp);
    canvas.addEventListener("pointercancel", handleNodePointerUp);
    canvas.addEventListener("keydown", handleCanvasKeydown);
    document.addEventListener("keydown", handleGlobalGameKeydown);
    stage?.addEventListener("pointermove", handleNodePointerMove);
    stage?.addEventListener("pointerleave", clearNodeHover);
  }

  function announceKeyboardStatus(message) {
    const status = document.getElementById("gameKeyboardStatus");
    if (status) {
      status.textContent = message;
    }
  }

  function getDirectionalNode(currentNode, key) {
    const direction = {
      ArrowLeft: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 },
      ArrowUp: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 },
    }[key];
    if (!direction) {
      return null;
    }

    const candidates = currentNodes
      .filter((node) => node !== currentNode)
      .map((node) => {
        const dx = node.x - currentNode.x;
        const dy = node.y - currentNode.y;
        const forward = dx * direction.x + dy * direction.y;
        const lateral = Math.abs(dx * direction.y - dy * direction.x);
        return {
          node,
          score: forward > 0 ? forward + lateral * 1.8 : Number.POSITIVE_INFINITY,
        };
      })
      .filter((candidate) => Number.isFinite(candidate.score))
      .sort((left, right) => left.score - right.score);

    return candidates[0]?.node || null;
  }

  function handleCanvasKeydown(event) {
    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      return;
    }

    if (event.key === "h" || event.key === "H") {
      event.preventDefault();
      requestHint();
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].includes(event.key)) {
      return;
    }

    event.preventDefault();
    const focusedNode =
      currentNodes.find((node) => node.id === keyboardFocusNodeId) ||
      currentNodes.find((node) => node.id === pendingStartNodeId) ||
      currentNodes.find((node) => node.type === "source") ||
      currentNodes[0];
    if (!focusedNode) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      selectNodeAtPosition(focusedNode.x, focusedNode.y);
      announceKeyboardStatus(
        pendingStartNodeId === focusedNode.id
          ? `${focusedNode.id} selected. Choose a destination node.`
          : `Node ${focusedNode.id} selected. ${gameState.networkStatus}.`,
      );
      return;
    }

    const nextNode = getDirectionalNode(focusedNode, event.key);
    if (!nextNode) {
      return;
    }
    keyboardFocusNodeId = nextNode.id;
    hoveredNodeId = nextNode.id;
    announceKeyboardStatus(
      `Focused node ${nextNode.id}, ${nextNode.chargeType.toLowerCase()} ${nextNode.type}. Press Enter to select.`,
    );
    window.reefHud?.update();
  }

  function handleGlobalGameKeydown(event) {
    if (
      event.key !== "Escape" ||
      document.querySelector("dialog[open]") ||
      event.target instanceof HTMLInputElement ||
      event.target instanceof HTMLSelectElement
    ) {
      return;
    }

    if (gameState.currentScreen === SCREEN_STATES.PLAYING) {
      event.preventDefault();
      pauseGame();
    } else if (gameState.currentScreen === SCREEN_STATES.PAUSED) {
      event.preventDefault();
      resumeGame();
    }
  }

  function getCanvasPosition(clientX, clientY) {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
      return null;
    }

    return {
      x: ((clientX - bounds.left) / bounds.width) * canvas.width,
      y: ((clientY - bounds.top) / bounds.height) * canvas.height,
    };
  }

  function findNodeAtPosition(position) {
    for (let index = currentNodes.length - 1; index >= 0; index -= 1) {
      const node = currentNodes[index];
      const dx = position.x - node.x;
      const dy = position.y - node.y;
      const hitRadius = node.radius + 7;
      if (dx * dx + dy * dy <= hitRadius * hitRadius) {
        return node;
      }
    }
    return null;
  }

  function handleNodePointerDown(event) {
    if (
      dragSession ||
      !event.isPrimary ||
      event.button !== 0 ||
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning
    ) {
      return;
    }

    activateAudio();
    canvas.focus({ preventScroll: true });
    const position = getCanvasPosition(event.clientX, event.clientY);
    if (!position) {
      return;
    }

    const node = findNodeAtPosition(position);
    dragSession = {
      pointerId: event.pointerId,
      node,
      startPointerPosition: position,
      moved: false,
    };

    if (node) {
      keyboardFocusNodeId = node.id;
      node.dragging = true;
      node.dragInvalid = false;
      node.returning = false;
      node.returnPath = [];
      node.dragStartPosition = { x: node.x, y: node.y };
      node.dragPath = [{ x: node.x, y: node.y }];
      node.dragOffset = { x: node.x - position.x, y: node.y - position.y };
      for (const candidate of currentNodes) {
        candidate.selected = candidate === node;
      }
      gameState.selectedNode = node;
      canvas.style.cursor = "grabbing";
      window.reefHud?.update();
    }

    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
  }

  function handleNodePointerUp(event) {
    const session = dragSession;
    if (!session || session.pointerId !== event.pointerId) {
      return;
    }

    const position = getCanvasPosition(event.clientX, event.clientY);
    if (position) {
      moveNodeWithPointer(session, position);
    }
    dragSession = null;

    if (!session.node) {
      if (!session.moved) {
        selectNodeAtPosition(
          session.startPointerPosition.x,
          session.startPointerPosition.y,
        );
      }
      hoveredNodeId = null;
      canvas.style.cursor = "default";
      return;
    }

    const node = session.node;
    node.dragging = false;
    const movedFromStart =
      Math.hypot(
        node.x - node.dragStartPosition.x,
        node.y - node.dragStartPosition.y,
      ) > 0.5;

    if (!session.moved) {
      node.dragInvalid = false;
      node.dragPath = [];
      selectNodeAtPosition(node.x, node.y);
      hoveredNodeId = node.id;
      canvas.style.cursor = "pointer";
      return;
    }

    pendingStartNodeId = null;
    gameState.connectionStartNodeId = null;
    gameState.connectionDestinationNodeId = null;

    if (node.dragInvalid) {
      node.returnPath = node.dragPath.slice(0, -1).reverse();
      node.returning = node.returnPath.length > 0;
      gameState.networkStatus = "MOVE BLOCKED";
      if (!node.returning) {
        node.dragInvalid = false;
      }
      window.reefHud?.notify(
        "invalid-movement",
        node.returning
          ? "Movement blocked. Returning the node to its previous position."
          : "The node cannot move to that position.",
      );
    } else {
      node.releaseEffect = 0.65;
      gameState.networkStatus = currentRails.some((rail) => rail.active)
        ? "NETWORK ACTIVE"
        : "READY";
      if (movedFromStart) {
        window.reefHud?.notify(
          "node-moved",
          `${node.id} moved to ${Math.round(node.x)}, ${Math.round(node.y)}.`,
        );
      }
    }

    node.dragPath = [];
    window.reefHud?.update();
    const hoveredNode = position ? findNodeAtPosition(position) : null;
    hoveredNodeId = hoveredNode?.id || null;
    canvas.style.cursor = hoveredNode ? "pointer" : "default";
  }

  function moveNodeWithPointer(session, pointerPosition) {
    if (!session.node) {
      if (
        Math.hypot(
          pointerPosition.x - session.startPointerPosition.x,
          pointerPosition.y - session.startPointerPosition.y,
        ) > DRAG_THRESHOLD
      ) {
        session.moved = true;
      }
      return;
    }

    const node = session.node;
    const pointerDistance = Math.hypot(
      pointerPosition.x - session.startPointerPosition.x,
      pointerPosition.y - session.startPointerPosition.y,
    );
    if (!session.moved && pointerDistance <= DRAG_THRESHOLD) {
      return;
    }

    session.moved = true;
    const x = pointerPosition.x + node.dragOffset.x;
    const y = pointerPosition.y + node.dragOffset.y;
    if (!isNodeMoveValid(node, x, y, node.x, node.y)) {
      node.dragInvalid = true;
      canvas.style.cursor = "not-allowed";
      return;
    }

    node.dragInvalid = false;
    if (Math.hypot(x - node.x, y - node.y) > 0.25) {
      setNodePosition(node, x, y);
      node.dragPath.push({ x: node.x, y: node.y });
    }
    canvas.style.cursor = "grabbing";
  }

  function isNodeMoveValid(node, x, y, fromX, fromY) {
    const margin = node.radius * node.scale + 4;
    if (
      x - margin < NODE_MOVE_AREA.left ||
      x + margin > NODE_MOVE_AREA.right ||
      y - margin < NODE_MOVE_AREA.top ||
      y + margin > NODE_MOVE_AREA.bottom
    ) {
      return false;
    }

    for (const other of currentNodes) {
      if (other === node) {
        continue;
      }

      const requiredDistance = margin + other.radius * other.scale + 4;
      if (
        distanceToSegmentSquared(
          other.x,
          other.y,
          fromX,
          fromY,
          x,
          y,
        ) < requiredDistance * requiredDistance
      ) {
        return false;
      }
    }

    for (const obstacle of getHudObstacleRects()) {
      const expanded = {
        left: obstacle.left - margin,
        right: obstacle.right + margin,
        top: obstacle.top - margin,
        bottom: obstacle.bottom + margin,
      };
      if (segmentIntersectsRect(fromX, fromY, x, y, expanded)) {
        return false;
      }
    }
    return true;
  }

  function getHudObstacleRects() {
    const canvasBounds = canvas.getBoundingClientRect();
    if (!canvasBounds.width || !canvasBounds.height) {
      return [];
    }

    return Array.from(
      document.querySelectorAll(
        ".hud-header, .hud-column .data-panel, .network-panel, #gameNotifications .game-notification.is-visible",
      ),
    )
      .map((element) => element.getBoundingClientRect())
      .filter((bounds) => bounds.width > 0 && bounds.height > 0)
      .map((bounds) => ({
        left: ((bounds.left - canvasBounds.left) / canvasBounds.width) * WIDTH,
        right: ((bounds.right - canvasBounds.left) / canvasBounds.width) * WIDTH,
        top: ((bounds.top - canvasBounds.top) / canvasBounds.height) * HEIGHT,
        bottom: ((bounds.bottom - canvasBounds.top) / canvasBounds.height) * HEIGHT,
      }));
  }

  function segmentIntersectsRect(startX, startY, endX, endY, rectangle) {
    const dx = endX - startX;
    const dy = endY - startY;
    let minimum = 0;
    let maximum = 1;
    const pValues = [-dx, dx, -dy, dy];
    const qValues = [
      startX - rectangle.left,
      rectangle.right - startX,
      startY - rectangle.top,
      rectangle.bottom - startY,
    ];

    for (let index = 0; index < pValues.length; index += 1) {
      const p = pValues[index];
      const q = qValues[index];
      if (p === 0) {
        if (q < 0) {
          return false;
        }
        continue;
      }

      const ratio = q / p;
      if (p < 0) {
        if (ratio > maximum) {
          return false;
        }
        minimum = Math.max(minimum, ratio);
      } else {
        if (ratio < minimum) {
          return false;
        }
        maximum = Math.min(maximum, ratio);
      }
    }
    return true;
  }

  function distanceToSegmentSquared(pointX, pointY, startX, startY, endX, endY) {
    const dx = endX - startX;
    const dy = endY - startY;
    const lengthSquared = dx * dx + dy * dy;
    const projection =
      lengthSquared === 0
        ? 0
        : Math.min(
            1,
            Math.max(
              0,
              ((pointX - startX) * dx + (pointY - startY) * dy) /
                lengthSquared,
            ),
          );
    const nearestX = startX + projection * dx;
    const nearestY = startY + projection * dy;
    return (pointX - nearestX) ** 2 + (pointY - nearestY) ** 2;
  }

  function setNodePosition(node, x, y) {
    node.previousPosition = { x: node.x, y: node.y };
    node.x = x;
    node.y = y;
    node.currentPosition = { x, y };
    for (const rail of currentRails) {
      if (rail.startNodeId === node.id || rail.endNodeId === node.id) {
        updateRailGeometry(rail);
      }
    }
  }

  function updateNodeMovement(deltaTime) {
    for (const node of currentNodes) {
      const targetScale = node.dragging ? 1.12 : node.selected ? 1.06 : 1;
      node.scale += (targetScale - node.scale) * Math.min(1, deltaTime * 14);
      node.releaseEffect = Math.max(0, node.releaseEffect - deltaTime);
      if (!node.returning) {
        continue;
      }

      let distanceLeft = NODE_RETURN_SPEED * deltaTime;
      while (distanceLeft > 0 && node.returnPath.length > 0) {
        const target = node.returnPath[0];
        const dx = target.x - node.x;
        const dy = target.y - node.y;
        const distance = Math.hypot(dx, dy);
        if (distance <= distanceLeft) {
          setNodePosition(node, target.x, target.y);
          node.returnPath.shift();
          distanceLeft -= distance;
        } else {
          setNodePosition(
            node,
            node.x + (dx / distance) * distanceLeft,
            node.y + (dy / distance) * distanceLeft,
          );
          distanceLeft = 0;
        }
      }

      if (node.returnPath.length === 0) {
        node.returning = false;
        node.dragInvalid = false;
        node.releaseEffect = 0.45;
        gameState.networkStatus = currentRails.some((rail) => rail.active)
          ? "NETWORK ACTIVE"
          : "READY";
        window.reefHud?.update();
      }
    }
  }

  function selectNodeAtPosition(x, y) {
    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      return false;
    }

    const node = findNodeAtPosition({ x, y });
    if (!node) {
      keyboardFocusNodeId = null;
      pendingStartNodeId = null;
      gameState.selectedNode = null;
      gameState.connectionStartNodeId = null;
      gameState.connectionDestinationNodeId = null;
      gameState.networkStatus =
        currentRails.some((rail) => rail.active) ? "NETWORK ACTIVE" : "READY";
      for (const candidate of currentNodes) {
        candidate.selected = false;
      }
      window.reefHud?.update();
      return true;
    }

    keyboardFocusNodeId = node.id;
    for (const candidate of currentNodes) {
      candidate.selected = candidate === node;
    }
    gameState.selectedNode = node;

    if (pendingStartNodeId === null) {
      pendingStartNodeId = node.id;
      gameState.connectionStartNodeId = node.id;
      gameState.connectionDestinationNodeId = null;
      gameState.networkStatus = "SELECT DESTINATION";
      window.reefHud?.update();
      return true;
    }

    const startNodeId = pendingStartNodeId;
    const endNodeId = node.id;
    pendingStartNodeId = null;
    if (startNodeId === endNodeId) {
      reportInvalidConnection(
        startNodeId,
        endNodeId,
        "Choose a different node for the destination.",
      );
      return true;
    }

    const rail = getRailForNodes(startNodeId, endNodeId);
    if (!rail || rail.blocked) {
      reportInvalidConnection(
        startNodeId,
        endNodeId,
        `No available rail connects ${startNodeId} to ${endNodeId}.`,
      );
      return true;
    }

    if (rail.active) {
      disconnectNodes(rail.id);
    } else if (rail.blocked) {
      invalidNodeIds = new Set([startNodeId, endNodeId]);
      invalidHighlightTime = 0.9;
      window.reefHud?.notify(
        "barrier-warning",
        "Tidal gate closed. Wait for the opening before connecting this rail.",
      );
    } else {
      connectNodes(startNodeId, endNodeId);
    }
    window.reefHud?.update();
    return true;
  }

  function handleNodePointerMove(event) {
    const position = getCanvasPosition(event.clientX, event.clientY);
    if (
      dragSession &&
      dragSession.pointerId === event.pointerId &&
      position &&
      gameState.currentScreen === SCREEN_STATES.PLAYING &&
      gameState.isRunning
    ) {
      moveNodeWithPointer(dragSession, position);
      if (dragSession.node) {
        return;
      }
    }

    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      clearNodeHover();
      return;
    }

    const node = position ? findNodeAtPosition(position) : null;
    hoveredNodeId = node ? node.id : null;
    canvas.style.cursor = node ? "pointer" : "default";
  }

  function clearNodeHover() {
    if (document.activeElement === canvas && keyboardFocusNodeId) {
      hoveredNodeId = keyboardFocusNodeId;
      return;
    }
    hoveredNodeId = null;
    if (canvas) {
      canvas.style.cursor = dragSession?.node ? "grabbing" : "default";
    }
  }

  function render() {
    const theme = getEnvironmentTheme();
    drawOceanBackground();
    drawLightRays(theme);
    drawLevelAtmosphere(theme);
    drawSeaPlants(theme);
    drawCoralFormations(theme);
    drawParticles(theme);
    drawBubbles(theme);
    if (
      gameState.currentScreen === SCREEN_STATES.PLAYING ||
      gameState.currentScreen === SCREEN_STATES.PAUSED
    ) {
      drawRails();
      drawTidalBarriers();
      drawEnergyNodes();
    }
    if (
      gameState.currentScreen === SCREEN_STATES.LEVEL_COMPLETE ||
      gameState.currentScreen === SCREEN_STATES.DAILY_COMPLETE ||
      gameState.currentScreen === SCREEN_STATES.FINAL_VICTORY
    ) {
      drawCompletionLighting(theme);
    }
    drawEffectParticles();
    drawTitle();
  }

  function drawRails() {
    for (const rail of currentRails) {
      drawRail(rail);
    }
  }

  function drawTidalBarriers() {
    for (const barrier of currentBarriers) {
      for (const railKey of barrier.railKeys) {
        const rail = currentRails.find(
          (candidate) =>
            [candidate.startNodeId, candidate.endNodeId].sort().join("|") ===
            railKey,
        );
        if (!rail) {
          continue;
        }

        const point = getRailPoint(rail, 0.5, railPointScratch);
        const angle =
          Math.atan2(rail.endY - rail.startY, rail.endX - rail.startX) +
          Math.PI / 2;
        context.save();
        context.translate(point.x, point.y);
        context.rotate(angle);
        context.strokeStyle = barrier.open ? "#68ffe2" : "#ff809b";
        context.fillStyle = barrier.open
          ? "rgba(45, 237, 197, 0.2)"
          : "rgba(235, 65, 108, 0.22)";
        context.shadowColor = barrier.open ? "#45f5d0" : "#ff5b83";
        context.shadowBlur = barrier.open ? 12 : 15;
        context.lineWidth = 2;
        context.beginPath();
        context.arc(0, 0, 10, 0, Math.PI * 2);
        context.fill();
        context.stroke();
        context.shadowBlur = 0;
        context.lineWidth = 2.5;
        context.beginPath();
        if (barrier.open) {
          context.moveTo(-6, -7);
          context.lineTo(-6, -2);
          context.moveTo(6, -7);
          context.lineTo(6, -2);
          context.moveTo(-6, 6);
          context.lineTo(-6, 2);
          context.moveTo(6, 6);
          context.lineTo(6, 2);
        } else {
          context.moveTo(-7, 0);
          context.lineTo(7, 0);
        }
        context.stroke();
        context.restore();
      }
    }
  }

  function drawRail(rail) {
    context.save();
    context.lineCap = "round";
    context.globalAlpha = rail.blocked ? 0.45 : rail.active ? 1 : 0.78;
    const theme = getEnvironmentTheme();
    context.shadowColor = rail.blocked
      ? "#ff708f"
      : rail.active
        ? theme.activeRail
        : "#247f99";
    context.shadowBlur = rail.active ? 20 + Math.sin(visualTime * 2) * 3 : 7;
    context.strokeStyle = rail.blocked
      ? "rgba(255, 112, 143, 0.68)"
      : rail.active
        ? "rgba(75, 235, 250, 0.86)"
        : "rgba(48, 147, 174, 0.46)";
    context.lineWidth = rail.width + (rail.active ? 3 : 1);
    traceRail(rail);
    context.stroke();

    context.shadowBlur = 0;
    context.strokeStyle = rail.blocked
      ? "rgba(255, 186, 202, 0.78)"
      : rail.active
        ? "rgba(225, 255, 255, 0.92)"
        : "rgba(121, 206, 219, 0.62)";
    context.lineWidth = rail.active ? 1.8 : 1;
    traceRail(rail);
    context.stroke();

    context.setLineDash(rail.active ? ACTIVE_RAIL_DASH : IDLE_RAIL_DASH);
    context.lineDashOffset = rail.active ? -visualTime * 12 : 0;
    context.strokeStyle = rail.active
      ? theme.atmosphere === "current"
        ? "rgba(147, 203, 255, 0.9)"
        : "rgba(194, 143, 255, 0.9)"
      : "rgba(157, 125, 219, 0.48)";
    context.lineWidth = rail.active ? 1.4 : 0.8;
    traceRail(rail);
    context.stroke();
    context.setLineDash(SOLID_DASH);

    drawRailConnectionPoint(rail.startX, rail.startY, rail);
    drawRailConnectionPoint(rail.endX, rail.endY, rail);
    if (rail.activationEffect > 0) {
      const progress = 1 - rail.activationEffect / 0.9;
      const point = getRailPoint(rail, progress, railPointScratch);
      context.globalAlpha = rail.activationEffect / 0.9;
      context.fillStyle = "#e7ffff";
      context.shadowColor = "#8ffbff";
      context.shadowBlur = 18;
      context.beginPath();
      context.arc(point.x, point.y, 3.5, 0, Math.PI * 2);
      context.fill();
    }
    if (rail.energyFlow) {
      const progress = (visualTime * 0.16 + rail.flowPhase) % 1;
      const point = getRailPoint(rail, progress, railPointScratch);
      context.globalAlpha = 0.72;
      context.fillStyle = "#eaffff";
      context.shadowColor = theme.activeRail;
      context.shadowBlur = 10;
      context.beginPath();
      context.arc(point.x, point.y, 2.4, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function traceRail(rail) {
    context.beginPath();
    context.moveTo(rail.startX, rail.startY);
    if (rail.controlPoint) {
      context.quadraticCurveTo(
        rail.controlPoint.x,
        rail.controlPoint.y,
        rail.endX,
        rail.endY,
      );
    } else {
      context.lineTo(rail.endX, rail.endY);
    }
  }

  function drawRailConnectionPoint(x, y, rail) {
    context.save();
    context.fillStyle = rail.blocked
      ? "#ff9bb0"
      : rail.active
        ? "#b4ffff"
        : "#78d8e6";
    context.shadowColor = rail.active ? "#53f5ff" : "#8e81d5";
    context.shadowBlur = rail.active ? 12 : 5;
    context.beginPath();
    context.arc(x, y, rail.active ? 3 : 2.2, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }

  function getRailPoint(rail, progress, point) {
    const t = Math.min(1, Math.max(0, progress));
    if (!rail.controlPoint) {
      point.x = rail.startX + (rail.endX - rail.startX) * t;
      point.y = rail.startY + (rail.endY - rail.startY) * t;
      return point;
    }

    const inverse = 1 - t;
    point.x =
      inverse * inverse * rail.startX +
      2 * inverse * t * rail.controlPoint.x +
      t * t * rail.endX;
    point.y =
      inverse * inverse * rail.startY +
      2 * inverse * t * rail.controlPoint.y +
      t * t * rail.endY;
    return point;
  }

  function drawEnergyNodes() {
    for (const node of currentNodes) {
      drawEnergyNode(node);
    }
  }

  function drawEnergyNode(node) {
    const pulse = 0.5 + Math.sin(visualTime * 2.2 + node.pulsePhase) * 0.5;
    const selected = node.selected;
    const hovered = hoveredNodeId === node.id;
    const invalid =
      node.dragInvalid ||
      (invalidHighlightTime > 0 && invalidNodeIds.has(node.id));
    const radius = node.radius;

    context.save();
    context.translate(node.x, node.y);
    context.scale(node.scale, node.scale);
    context.globalAlpha = node.active ? 1 : 0.55;

    context.shadowColor = invalid ? "#ff456f" : node.color;
    const activeGlow = node.energyFlowStatus === "FLOWING" ? 5 : 0;
    context.shadowBlur =
      (node.dragging ? 32 : selected ? 24 : hovered ? 19 : 12) +
      pulse * 4 +
      activeGlow;
    const body = context.createRadialGradient(
      -radius * 0.28,
      -radius * 0.32,
      1,
      0,
      0,
      radius,
    );
    body.addColorStop(0, "#e5ffff");
    body.addColorStop(0.16, node.color);
    body.addColorStop(0.56, "#0b4054");
    body.addColorStop(1, "#041629");
    context.fillStyle = body;
    context.beginPath();
    context.arc(0, 0, radius, 0, Math.PI * 2);
    context.fill();

    context.shadowBlur = 0;
    context.strokeStyle = invalid ? "#ff6389" : node.color;
    context.lineWidth = selected || hovered ? 2.5 : 1.5;
    context.beginPath();
    context.arc(0, 0, radius + 3 + pulse * 1.5, 0, Math.PI * 2);
    context.stroke();

    if (invalid) {
      context.strokeStyle = "#ff6389";
      context.shadowColor = "#ff456f";
      context.shadowBlur = 16;
      context.lineWidth = 2;
      context.beginPath();
      context.arc(0, 0, radius + 11, 0, Math.PI * 2);
      context.stroke();
      context.shadowBlur = 0;
    }

    if (selected) {
      context.save();
      context.rotate(-visualTime * 0.35);
      context.setLineDash(SELECTED_NODE_DASH);
      context.lineWidth = 1.5;
      context.globalAlpha = 0.85;
      context.beginPath();
      context.arc(0, 0, radius + 9 + pulse * 2, 0, Math.PI * 2);
      context.stroke();
      context.restore();
    } else if (hovered) {
      context.globalAlpha = 0.7;
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(0, 0, radius + 8, 0, Math.PI * 2);
      context.stroke();
    }

    if (node.releaseEffect > 0) {
      const progress = 1 - node.releaseEffect / 0.65;
      context.globalAlpha = node.releaseEffect / 0.65;
      context.strokeStyle = "#e7ffff";
      context.lineWidth = 1.5;
      context.beginPath();
      context.arc(0, 0, radius + 5 + progress * 12, 0, Math.PI * 2);
      context.stroke();
    }

    context.globalAlpha = node.active ? 1 : 0.55;
    drawChargeGlyph(node);
    drawNodeEnergy(node);

    context.shadowBlur = 0;
    context.globalAlpha = 0.95;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = node.color;
    context.font = "700 8px Arial, Helvetica, sans-serif";
    context.fillText(node.chargeType, 0, -radius - 13, 88);
    context.fillStyle = "#d6faff";
    context.font = "700 9px Arial, Helvetica, sans-serif";
    context.fillText(String(node.id).toUpperCase(), 0, radius + 15, 108);
    context.restore();
  }

  function drawChargeGlyph(node) {
    const size = node.radius * 0.31;
    context.save();
    context.strokeStyle = node.color;
    context.fillStyle = node.color;
    context.lineWidth = 1.8;
    context.shadowColor = node.color;
    context.shadowBlur = 7;

    if (node.chargeType === "CYAN") {
      context.beginPath();
      context.arc(0, -2, size * 0.72, 0, Math.PI * 2);
      context.stroke();
      context.beginPath();
      context.moveTo(-size * 0.45, size * 0.52);
      context.lineTo(size * 0.45, size * 0.52);
      context.stroke();
    } else if (node.chargeType === "PURPLE") {
      context.beginPath();
      context.moveTo(0, -size);
      context.lineTo(size * 0.75, 0);
      context.lineTo(0, size);
      context.lineTo(-size * 0.75, 0);
      context.closePath();
      context.fill();
      context.fillStyle = "#fff";
      context.beginPath();
      context.arc(0, 0, 1.5, 0, Math.PI * 2);
      context.fill();
    } else if (node.chargeType === "GREEN") {
      context.beginPath();
      context.moveTo(0, -size);
      context.lineTo(size * 0.9, size * 0.72);
      context.lineTo(-size * 0.9, size * 0.72);
      context.closePath();
      context.stroke();
      context.beginPath();
      context.arc(0, 1, size * 0.24, 0, Math.PI * 2);
      context.fill();
    } else {
      context.beginPath();
      for (let point = 0; point < 8; point += 1) {
        const angle = (point * Math.PI) / 4 - Math.PI / 2;
        const pointRadius = point % 2 === 0 ? size : size * 0.42;
        const x = Math.cos(angle) * pointRadius;
        const y = Math.sin(angle) * pointRadius;
        if (point === 0) {
          context.moveTo(x, y);
        } else {
          context.lineTo(x, y);
        }
      }
      context.closePath();
      context.fill();
    }
    context.restore();
  }

  function drawNodeEnergy(node) {
    const segmentCount = 5;
    const filledSegments = Math.round(node.energyLevel * segmentCount);
    context.save();
    context.shadowBlur = 0;
    for (let segment = 0; segment < segmentCount; segment += 1) {
      context.globalAlpha = segment < filledSegments ? 0.95 : 0.24;
      context.fillStyle = segment < filledSegments ? node.color : "#a8d7dc";
      context.fillRect(-8 + segment * 4, node.radius * 0.49, 2.5, 2);
    }
    context.restore();
  }

  function getEnvironmentTheme() {
    return ENVIRONMENT_THEMES[gameState.currentLevel] || ENVIRONMENT_THEMES[1];
  }

  function createParticles() {
    return Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * WIDTH,
      y: Math.random() * HEIGHT,
      radius: 0.7 + Math.random() * 1.8,
      speed: 5 + Math.random() * 13,
      drift: 0.4 + Math.random() * 1.1,
      driftStrength: 3 + Math.random() * 8,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.18 + Math.random() * 0.4,
    }));
  }

  function createBubbles() {
    return Array.from({ length: BUBBLE_COUNT }, () => {
      const bubble = {
        x: 0,
        y: Math.random() * HEIGHT,
        radius: 2 + Math.random() * 3.5,
        speed: 9 + Math.random() * 14,
        drift: 4 + Math.random() * 9,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.18 + Math.random() * 0.16,
        rightSide: Math.random() >= 0.5,
      };
      bubble.x = bubble.rightSide
        ? 1000 + Math.random() * 260
        : 16 + Math.random() * 268;
      return bubble;
    });
  }

  function createEffectParticlePool() {
    return Array.from({ length: EFFECT_PARTICLE_COUNT }, () => ({
      x: 0,
      y: 0,
      velocityX: 0,
      velocityY: 0,
      radius: 1,
      life: 0,
      lifetime: 1,
      color: "#ffffff",
      active: false,
    }));
  }

  function emitEffectParticles(x, y, count, color, speed) {
    if (effectParticles.length === 0) {
      return;
    }

    const particleCount = Math.min(count, effectParticles.length);
    for (let index = 0; index < particleCount; index += 1) {
      const particle = effectParticles[effectParticleCursor];
      effectParticleCursor =
        (effectParticleCursor + 1) % effectParticles.length;
      const angle =
        (index / particleCount) * Math.PI * 2 + Math.random() * 0.24;
      const velocity = speed * (0.55 + Math.random() * 0.65);
      particle.x = x;
      particle.y = y;
      particle.velocityX = Math.cos(angle) * velocity;
      particle.velocityY = Math.sin(angle) * velocity;
      particle.radius = 1.2 + Math.random() * 2.1;
      particle.lifetime = 0.42 + Math.random() * 0.54;
      particle.life = particle.lifetime;
      particle.color = color;
      particle.active = true;
    }
  }

  function updateBubbles(deltaTime, soundDeltaTime) {
    bubbleAudioCooldown = Math.max(0, bubbleAudioCooldown - soundDeltaTime);
    for (const bubble of bubbles) {
      bubble.y -= bubble.speed * deltaTime;
      bubble.x +=
        Math.sin(visualTime * 0.8 + bubble.phase) * bubble.drift * deltaTime;
      if (bubble.y + bubble.radius < 0) {
        bubble.y = HEIGHT + bubble.radius;
        bubble.x = bubble.rightSide
          ? 1000 + Math.random() * 260
          : 16 + Math.random() * 268;
        if (
          bubbleAudioCooldown === 0 &&
          gameState.currentScreen === SCREEN_STATES.PLAYING &&
          gameState.isRunning
        ) {
          playAudioCue("bubble");
          bubbleAudioCooldown = 9;
        }
      }
    }
  }

  function updateEffectParticles(deltaTime, movementDelta) {
    for (const particle of effectParticles) {
      if (!particle.active) {
        continue;
      }
      particle.x += particle.velocityX * movementDelta;
      particle.y += particle.velocityY * movementDelta;
      particle.life = Math.max(0, particle.life - deltaTime);
      if (particle.life === 0) {
        particle.active = false;
      }
    }
  }

  function refreshBackgroundCache() {
    if (!backgroundCacheCanvas) {
      backgroundCacheCanvas = document.createElement("canvas");
      backgroundCacheCanvas.width = WIDTH;
      backgroundCacheCanvas.height = HEIGHT;
    }

    const cachedContext = backgroundCacheCanvas.getContext("2d");
    if (!cachedContext) {
      throw new Error("Unable to create the reef background cache.");
    }

    const previousContext = context;
    context = cachedContext;
    try {
      const theme = getEnvironmentTheme();
      context.clearRect(0, 0, WIDTH, HEIGHT);
      const background = context.createLinearGradient(0, 0, 0, HEIGHT);
      background.addColorStop(0, theme.surface);
      background.addColorStop(0.35, theme.midwater);
      background.addColorStop(0.72, theme.lower);
      background.addColorStop(1, theme.deep);
      context.fillStyle = background;
      context.fillRect(0, 0, WIDTH, HEIGHT);

      const deepGlow = context.createRadialGradient(
        640,
        320,
        30,
        640,
        360,
        690,
      );
      deepGlow.addColorStop(0, theme.glow);
      deepGlow.addColorStop(0.55, theme.haze);
      deepGlow.addColorStop(1, "rgba(1, 8, 24, 0.58)");
      context.fillStyle = deepGlow;
      context.fillRect(0, 0, WIDTH, HEIGHT);
      drawDistantReef(theme);
      drawReefShelves(theme);
      backgroundCacheLevel = gameState.currentLevel;
    } finally {
      context = previousContext;
    }
  }

  function drawOceanBackground() {
    if (!backgroundCacheCanvas || backgroundCacheLevel !== gameState.currentLevel) {
      refreshBackgroundCache();
    }
    context.drawImage(backgroundCacheCanvas, 0, 0);
    drawWaterBands(getEnvironmentTheme());
  }

  function drawWaterBands(theme) {
    context.save();
    for (let i = 0; i < 5; i += 1) {
      const y = 110 + i * 112;
      const alpha = 0.05 + (Math.sin(visualTime * 0.35 + i) + 1) * 0.04;
      const band = context.createLinearGradient(0, y, 0, y + 90);
      band.addColorStop(0, "rgba(65, 217, 231, 0)");
      band.addColorStop(0.5, theme.current);
      band.addColorStop(1, "rgba(65, 217, 231, 0)");
      context.fillStyle = band;
      context.globalAlpha = alpha;
      context.fillRect(0, y, WIDTH, 90);
    }
    context.restore();
  }

  function drawLightRays(theme) {
    context.save();
    for (const ray of LIGHT_RAYS) {
      const sway = Math.sin(visualTime * 0.22 + ray.phase) * 24;
      const startX = ray.origin + sway;
      const endX = startX + Math.sin(visualTime * 0.15 + ray.phase) * 60;
      const rayGradient = context.createLinearGradient(startX, 0, endX, ray.length);
      rayGradient.addColorStop(0, theme.ray);
      rayGradient.addColorStop(0.65, "rgba(89, 222, 237, 0.025)");
      rayGradient.addColorStop(1, "rgba(64, 203, 222, 0)");

      context.beginPath();
      context.moveTo(startX - 10, 0);
      context.lineTo(startX + 10, 0);
      context.lineTo(endX + ray.spread, ray.length);
      context.lineTo(endX - ray.spread, ray.length);
      context.closePath();
      context.fillStyle = rayGradient;
      context.globalAlpha = ray.alpha * (theme.atmosphere === "final" ? 1.25 : 1);
      context.fill();
    }
    context.restore();
  }

  function drawLevelAtmosphere(theme) {
    if (theme.atmosphere === "current") {
      context.save();
      context.lineCap = "round";
      for (let lane = 0; lane < 4; lane += 1) {
        const topLane = lane < 2;
        const y = topLane ? 112 + lane * 34 : 624 + (lane - 2) * 34;
        const phase = visualTime * (gameState.currentLevel === 2 ? 0.36 : 0.52) + lane;
        const driftA = Math.sin(phase) * 9;
        const driftB = Math.sin(phase + 2.3) * 13;
        context.beginPath();
        context.moveTo(0, y);
        context.bezierCurveTo(
          320,
          y + driftA,
          900,
          y + driftB,
          WIDTH,
          y + Math.sin(phase + 4.1) * 8,
        );
        context.globalAlpha = lane % 2 === 0 ? 0.11 : 0.065;
        context.strokeStyle = theme.current;
        context.lineWidth = lane % 2 === 0 ? 2 : 1;
        context.setLineDash(lane % 2 === 0 ? CURRENT_DASH : SOLID_DASH);
        context.lineDashOffset = -visualTime * 11;
        context.stroke();
      }
      context.setLineDash(SOLID_DASH);
      context.restore();
      return;
    }

    if (theme.atmosphere === "pressure") {
      context.save();
      context.globalAlpha = 0.07;
      context.strokeStyle = theme.ray;
      context.lineWidth = 1;
      for (let ring = 0; ring < 4; ring += 1) {
        const radius = 62 + ring * 29 + Math.sin(visualTime * 0.24 + ring) * 3;
        context.beginPath();
        context.arc(112, 362, radius, -Math.PI * 0.46, Math.PI * 0.46);
        context.stroke();
        context.beginPath();
        context.arc(1168, 362, radius, Math.PI * 0.54, Math.PI * 1.46);
        context.stroke();
      }
      context.restore();
      return;
    }

    if (theme.atmosphere === "final") {
      const light = context.createRadialGradient(640, 345, 20, 640, 345, 530);
      light.addColorStop(0, "rgba(151, 129, 255, 0.075)");
      light.addColorStop(0.55, "rgba(105, 159, 255, 0.035)");
      light.addColorStop(1, "rgba(4, 10, 32, 0)");
      context.fillStyle = light;
      context.fillRect(0, 0, WIDTH, HEIGHT);
    }
  }

  function drawCompletionLighting(theme) {
    const victory = gameState.currentScreen === SCREEN_STATES.FINAL_VICTORY;
    const glow = context.createRadialGradient(
      WIDTH / 2,
      HEIGHT / 2,
      24,
      WIDTH / 2,
      HEIGHT / 2,
      victory ? 560 : 390,
    );
    glow.addColorStop(
      0,
      victory ? "rgba(174, 142, 255, 0.15)" : "rgba(125, 255, 226, 0.1)",
    );
    glow.addColorStop(0.6, theme.haze);
    glow.addColorStop(1, "rgba(2, 10, 26, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, WIDTH, HEIGHT);
  }

  function drawDistantReef(theme) {
    context.save();
    context.globalAlpha = 0.42;
    context.fillStyle = theme.reef;
    context.beginPath();
    context.moveTo(0, 574);
    context.lineTo(0, 525);
    context.quadraticCurveTo(45, 490, 85, 522);
    context.quadraticCurveTo(122, 476, 160, 511);
    context.quadraticCurveTo(207, 463, 248, 514);
    context.quadraticCurveTo(286, 488, 332, 535);
    context.lineTo(332, HEIGHT);
    context.lineTo(0, HEIGHT);
    context.closePath();
    context.fill();

    context.beginPath();
    context.moveTo(WIDTH, 566);
    context.lineTo(WIDTH, 514);
    context.quadraticCurveTo(1230, 475, 1196, 517);
    context.quadraticCurveTo(1158, 462, 1112, 509);
    context.quadraticCurveTo(1068, 480, 1024, 530);
    context.lineTo(1024, HEIGHT);
    context.lineTo(WIDTH, HEIGHT);
    context.closePath();
    context.fill();

    drawSilhouettePlant(92, 544, 64, 3, 0.13, theme.current);
    drawSilhouettePlant(1175, 534, 79, 4, 0.16, theme.current);
    drawSilhouettePlant(282, 572, 42, 3, 0.12, theme.current);
    drawSilhouettePlant(1030, 568, 48, 3, 0.12, theme.current);
    context.restore();
  }

  function drawSilhouettePlant(x, baseY, height, fronds, alpha, color) {
    context.save();
    context.globalAlpha = alpha;
    context.strokeStyle = color;
    context.lineWidth = 5;
    context.lineCap = "round";

    for (let i = 0; i < fronds; i += 1) {
      const baseX = x + (i - (fronds - 1) / 2) * 12;
      const sway = Math.sin(visualTime * 0.7 + i) * 8;
      context.beginPath();
      context.moveTo(baseX, baseY);
      context.quadraticCurveTo(baseX + sway - 8, baseY - height * 0.58, baseX + sway, baseY - height);
      context.stroke();
    }
    context.restore();
  }

  function drawReefShelves(theme) {
    drawShelf(true, theme);
    drawShelf(false, theme);
    drawBottomSeabed();
  }

  function drawShelf(isLeft, theme) {
    context.save();
    const shelfGradient = context.createLinearGradient(0, 510, 0, HEIGHT);
    shelfGradient.addColorStop(0, theme.shelf);
    shelfGradient.addColorStop(0.24, "#10394f");
    shelfGradient.addColorStop(1, theme.deep);

    context.beginPath();
    if (isLeft) {
      context.moveTo(0, 490);
      context.bezierCurveTo(88, 470, 140, 540, 232, 552);
      context.bezierCurveTo(290, 559, 324, 585, 380, 625);
      context.lineTo(360, HEIGHT);
      context.lineTo(0, HEIGHT);
    } else {
      context.moveTo(WIDTH, 478);
      context.bezierCurveTo(1198, 458, 1150, 532, 1060, 550);
      context.bezierCurveTo(1001, 564, 965, 587, 906, 631);
      context.lineTo(922, HEIGHT);
      context.lineTo(WIDTH, HEIGHT);
    }
    context.closePath();
    context.fillStyle = shelfGradient;
    context.shadowColor = "rgba(23, 224, 222, 0.18)";
    context.shadowBlur = 22;
    context.fill();
    context.shadowBlur = 0;

    context.beginPath();
    if (isLeft) {
      context.moveTo(0, 490);
      context.bezierCurveTo(88, 470, 140, 540, 232, 552);
      context.bezierCurveTo(286, 558, 330, 587, 364, 612);
    } else {
      context.moveTo(WIDTH, 478);
      context.bezierCurveTo(1198, 458, 1150, 532, 1060, 550);
      context.bezierCurveTo(1004, 564, 954, 592, 914, 615);
    }
    context.strokeStyle = "rgba(88, 231, 227, 0.34)";
    context.lineWidth = 3;
    context.stroke();

    drawRockDetails(isLeft);
    context.restore();
  }

  function drawRockDetails(isLeft) {
    const stones = isLeft
      ? [
          [46, 602, 34, 20], [115, 625, 48, 26], [213, 624, 42, 24],
          [297, 665, 49, 27], [28, 681, 58, 24],
        ]
      : [
          [1233, 590, 36, 20], [1160, 624, 49, 28], [1067, 624, 42, 24],
          [978, 666, 48, 28], [1250, 677, 58, 25],
        ];

    for (const [x, y, width, height] of stones) {
      const rock = context.createLinearGradient(x, y - height, x, y + height);
      rock.addColorStop(0, "#236276");
      rock.addColorStop(1, "#0a263d");
      context.beginPath();
      context.ellipse(x, y, width, height, -0.12, 0, Math.PI * 2);
      context.fillStyle = rock;
      context.fill();
      context.strokeStyle = "rgba(91, 188, 190, 0.13)";
      context.lineWidth = 1;
      context.stroke();
    }
  }

  function drawBottomSeabed() {
    const seabed = context.createLinearGradient(0, 665, 0, HEIGHT);
    seabed.addColorStop(0, "rgba(5, 35, 52, 0)");
    seabed.addColorStop(1, "rgba(2, 14, 30, 0.72)");
    context.fillStyle = seabed;
    context.fillRect(0, 650, WIDTH, 70);

    context.save();
    context.strokeStyle = "rgba(65, 163, 175, 0.16)";
    context.lineWidth = 1;
    for (let i = 0; i < 15; i += 1) {
      const x = 388 + i * 36;
      const y = 697 + Math.sin(i * 1.7) * 8;
      context.beginPath();
      context.moveTo(x, y);
      context.quadraticCurveTo(x + 16, y - 5, x + 31, y);
      context.stroke();
    }
    context.restore();
  }

  function drawSeaPlants(theme) {
    drawKelp(47, 624, 126, 4, 0.15, theme.coral);
    drawKelp(1230, 613, 144, 5, 0.18, theme.current);
    drawKelp(270, 640, 77, 3, 0.12, theme.coralAccent);
    drawKelp(1000, 635, 88, 3, 0.13, theme.current);
  }

  function drawKelp(x, baseY, height, fronds, phase, color) {
    context.save();
    context.lineCap = "round";
    context.lineJoin = "round";
    for (let i = 0; i < fronds; i += 1) {
      const offset = (i - (fronds - 1) / 2) * 11;
      const sway = Math.sin(visualTime * 0.8 + phase + i * 0.65);
      const tipX = x + offset + sway * 13;
      const tipY = baseY - height * (0.72 + (i % 3) * 0.1);

      context.beginPath();
      context.moveTo(x + offset * 0.35, baseY);
      context.bezierCurveTo(
        x + offset + sway * 5,
        baseY - height * 0.35,
        tipX - sway * 8,
        tipY + height * 0.24,
        tipX,
        tipY,
      );
      context.strokeStyle = color;
      context.globalAlpha = 0.58;
      context.lineWidth = 5 - (i % 2);
      context.shadowColor = color;
      context.shadowBlur = 12;
      context.stroke();

      context.shadowBlur = 0;
      context.globalAlpha = 0.38;
      context.fillStyle = "#b5fff1";
      context.beginPath();
      context.arc(tipX, tipY, 2.1, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawCoralFormations(theme) {
    drawBranchingCoral(92, 584, 1.02, theme.coral, 0.8);
    drawBranchingCoral(197, 595, 0.68, theme.coralAccent, 2.1);
    drawFanCoral(314, 626, 0.76, theme.current, 1.4);
    drawBranchingCoral(1184, 576, 1.08, theme.current, 2.8);
    drawBranchingCoral(1082, 597, 0.7, theme.coralAccent, 0.3);
    drawFanCoral(963, 632, 0.82, theme.coral, 2.4);
    drawMushroomCoral(48, 617, 0.88, theme.coral, 1.1);
    drawMushroomCoral(1245, 608, 0.9, theme.coralAccent, 2.7);
  }

  function drawBranchingCoral(x, baseY, scale, color, phase) {
    const pulse = 0.78 + (Math.sin(visualTime * 1.35 + phase) + 1) * 0.12;

    context.save();
    context.translate(x, baseY);
    context.scale(scale, scale);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.shadowColor = color;
    context.shadowBlur = 19 * pulse;
    context.strokeStyle = color;
    context.globalAlpha = 0.78;

    for (const [x1, y1, controlX, controlY, x2, y2] of CORAL_BRANCHES) {
      context.beginPath();
      context.moveTo(x1, y1);
      context.quadraticCurveTo(controlX, controlY, x2, y2);
      context.lineWidth = y1 === 0 ? 9 : 6;
      context.stroke();

      context.beginPath();
      context.arc(x2, y2, 3.4, 0, Math.PI * 2);
      context.fillStyle = "#d1ffff";
      context.fill();
    }
    context.restore();
  }

  function drawFanCoral(x, baseY, scale, color, phase) {
    const pulse = 0.72 + (Math.sin(visualTime * 1.1 + phase) + 1) * 0.14;
    context.save();
    context.translate(x, baseY);
    context.scale(scale, scale);
    context.lineCap = "round";
    context.strokeStyle = color;
    context.shadowColor = color;
    context.shadowBlur = 15 * pulse;
    context.globalAlpha = 0.72;
    context.lineWidth = 4;

    for (let i = 0; i < 9; i += 1) {
      const angle = -Math.PI * 0.94 + (Math.PI * 0.88 * i) / 8;
      const length = 47 + Math.sin(i * 2.2) * 9;
      context.beginPath();
      context.moveTo(0, 0);
      context.quadraticCurveTo(
        Math.cos(angle) * length * 0.48,
        Math.sin(angle) * length * 0.48,
        Math.cos(angle) * length,
        Math.sin(angle) * length,
      );
      context.stroke();
    }
    context.restore();
  }

  function drawMushroomCoral(x, baseY, scale, color, phase) {
    const pulse = 0.8 + (Math.sin(visualTime * 1.55 + phase) + 1) * 0.12;
    context.save();
    context.translate(x, baseY);
    context.scale(scale, scale);
    context.shadowColor = color;
    context.shadowBlur = 16 * pulse;
    context.fillStyle = color;
    context.globalAlpha = 0.76;

    for (let i = 0; i < 3; i += 1) {
      const offset = (i - 1) * 23;
      const height = 28 + (i % 2) * 13;
      context.fillRect(offset - 3, -height, 6, height);
      context.beginPath();
      context.ellipse(offset, -height, 13, 7, 0, Math.PI, Math.PI * 2);
      context.fill();
      context.fillStyle = "#d4ffff";
      context.globalAlpha = 0.44;
      context.beginPath();
      context.arc(offset, -height - 1, 2.2, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = color;
      context.globalAlpha = 0.76;
    }
    context.restore();
  }

  function drawParticles(theme) {
    context.save();
    for (const particle of particles) {
      const shimmer = 0.75 + Math.sin(visualTime * 1.8 + particle.phase) * 0.25;
      context.globalAlpha = particle.alpha * shimmer;
      context.fillStyle = theme.particle;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawBubbles(theme) {
    context.save();
    context.lineWidth = 1;
    for (const bubble of bubbles) {
      const shimmer = 0.86 + Math.sin(visualTime * 0.9 + bubble.phase) * 0.14;
      context.globalAlpha = bubble.alpha * shimmer;
      context.strokeStyle = theme.particle;
      context.shadowColor = theme.current;
      context.shadowBlur = 4;
      context.beginPath();
      context.arc(bubble.x, bubble.y, bubble.radius, 0, Math.PI * 2);
      context.stroke();
      context.shadowBlur = 0;
      context.globalAlpha *= 0.55;
      context.beginPath();
      context.arc(
        bubble.x - bubble.radius * 0.3,
        bubble.y - bubble.radius * 0.34,
        0.8,
        0,
        Math.PI * 2,
      );
      context.fillStyle = "#ffffff";
      context.fill();
    }
    context.restore();
  }

  function drawEffectParticles() {
    context.save();
    for (const particle of effectParticles) {
      if (!particle.active) {
        continue;
      }
      context.globalAlpha = Math.min(1, particle.life / particle.lifetime);
      context.fillStyle = particle.color;
      context.shadowColor = particle.color;
      context.shadowBlur = 8;
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawTitle() {
    if (
      ![
        SCREEN_STATES.LEVEL_COMPLETE,
        SCREEN_STATES.DAILY_COMPLETE,
        SCREEN_STATES.GAME_OVER,
        SCREEN_STATES.FINAL_VICTORY,
      ].includes(gameState.currentScreen)
    ) {
      return;
    }

    drawScreenTitle();
  }

  function drawScreenTitle() {
    const level = LEVEL_CONFIGS.find(
      (configuration) => configuration.id === gameState.currentLevel,
    );
    const labels = {
      [SCREEN_STATES.LEVEL_SELECT]: "SELECT A DIVE SITE",
      [SCREEN_STATES.HOW_TO_PLAY]: "HOW TO PLAY",
      [SCREEN_STATES.PLAYING]: level ? level.name.toUpperCase() : "REEF NETWORK",
      [SCREEN_STATES.PAUSED]: "DIVE PAUSED",
      [SCREEN_STATES.LEVEL_COMPLETE]: "LEVEL COMPLETE",
      [SCREEN_STATES.DAILY_COMPLETE]: "DAILY DIVE COMPLETE",
      [SCREEN_STATES.GAME_OVER]: "DIVE COMPLETE",
      [SCREEN_STATES.FINAL_VICTORY]: "REEF NETWORK RESTORED",
      [SCREEN_STATES.SETTINGS]: "DIVE SETTINGS",
    };

    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#b9fbff";
    context.font = "700 42px Arial, Helvetica, sans-serif";
    context.shadowColor = "rgba(70, 235, 246, 0.5)";
    context.shadowBlur = 18;
    context.fillText(labels[gameState.currentScreen] || "BIOLUMINESCENT REEF", WIDTH / 2, HEIGHT / 2 - 24);
    context.shadowBlur = 0;

    if (gameState.currentScreen === SCREEN_STATES.PLAYING && level) {
      context.fillStyle = "#69d9e8";
      context.font = "20px Arial, Helvetica, sans-serif";
      context.fillText(
        `LEVEL ${level.id}  ·  ${level.difficulty.toUpperCase()}`,
        WIDTH / 2,
        HEIGHT / 2 + 30,
      );
    }
  }

  function gameLoop(timestamp) {
    const deltaTime =
      previousFrameTime === 0 ? 0 : (timestamp - previousFrameTime) / 1000;
    previousFrameTime = timestamp;

    try {
      update(deltaTime);
      if (gameState.currentScreen !== SCREEN_STATES.PAUSED) {
        render();
      }
      window.reefHud?.update();
      if (frameLoopStarted) {
        requestAnimationFrame(gameLoop);
      }
    } catch (error) {
      frameLoopStarted = false;
      console.error("Game loop failed:", error);
      displayError(error);
    }
  }

  function displayError(error) {
    if (!canvas || !context) {
      return;
    }

    context.fillStyle = "#061b35";
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.fillStyle = "#ffb4a8";
    context.font = "20px Arial, Helvetica, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(
      `Unable to start the game: ${error.message}`,
      WIDTH / 2,
      HEIGHT / 2,
      WIDTH - 48,
    );
  }

  function getDailyChallenge() {
    const challenge =
      gameState.activeMode === "DAILY" && gameState.dailyChallenge
        ? gameState.dailyChallenge
        : ensureCurrentDailyChallenge();
    const level = LEVEL_CONFIGS.find(
      (configuration) => configuration.id === challenge.levelId,
    );
    return {
      ...challenge,
      levelName: level.name,
      description: level.description,
      objective: level.objective,
    };
  }

  window.reefGame = {
    state: gameState,
    screens: SCREEN_STATES,
    levels: LEVEL_CONFIGS,
    achievements: ACHIEVEMENTS,
    initGame,
    startLevel,
    startDailyChallenge,
    loadLevel,
    update,
    render,
    createRail,
    drawRail,
    updateRail,
    connectNodes,
    disconnectNodes,
    getRailById,
    getCurrentNodes: () => currentNodes,
    getCurrentRails: () => currentRails,
    getCurrentBarriers: () => currentBarriers,
    getPoweredNodePath,
    pauseGame,
    resumeGame,
    completeLevel,
    resetLevel,
    returnToMenu,
    showScreen,
    unlockNextLevel,
    setSoundEnabled,
    setMusicEnabled,
    setMasterVolume,
    setDifficultyMode,
    requestHint,
    getHintStatus,
    setDisplayScale,
    activateAudio,
    playAudioCue,
    resetProgress,
    getBestScore: () => bestScore,
    getBestStars: (levelId) =>
      gameState.statistics.bestPerformanceByLevel[levelId]?.stars || 0,
    getDailyChallenge,
    getDailyChallengeForDate: createDailyChallengeDefinition,
  };

  initGame();
})();

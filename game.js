(() => {
  "use strict";

  const WIDTH = 1280;
  const HEIGHT = 720;
  const MAX_DELTA_TIME = 0.05;
  const PARTICLE_COUNT = 72;
  const BUBBLE_COUNT = 16;
  const EFFECT_PARTICLE_COUNT = 96;
  const FISH_POOL_SIZE = 8;
  const ORGANISM_POOL_SIZE = 10;
  const ENVIRONMENT_THEMES = Object.freeze({
    1: {
      surface: "#09233f",
      midwater: "#0c445d",
      lower: "#0d5d67",
      deep: "#031c33",
      glow: "rgba(52, 214, 192, 0.24)",
      haze: "rgba(68, 232, 214, 0.11)",
      reef: "#07344a",
      shelf: "#1c5768",
      ray: "#c6fff2",
      current: "#46e0d4",
      coral: "#4cf5e6",
      coralAccent: "#ff8fb8",
      particle: "#dfffff",
      activeRail: "#53f5ff",
      atmosphere: "calm",
      rayAlphaScale: 1.25,
      fishCount: 7,
      fishColors: ["#7fffe8", "#ffd485", "#ff9ec4"],
      organismCount: 0,
      currentSpeed: 0.7,
      swayMultiplier: 1,
      depthVignette: 0.45,
      causticStrength: 0.12,
    },
    2: {
      surface: "#071a3c",
      midwater: "#114174",
      lower: "#076084",
      deep: "#051731",
      glow: "rgba(45, 148, 248, 0.24)",
      haze: "rgba(78, 190, 255, 0.12)",
      reef: "#0a3256",
      shelf: "#165070",
      ray: "#a2e0ff",
      current: "#44c8ff",
      coral: "#4ce0ff",
      coralAccent: "#9a94ff",
      particle: "#c2eeff",
      activeRail: "#59caff",
      atmosphere: "current",
      rayAlphaScale: 0.95,
      fishCount: 5,
      fishColors: ["#7ae4ff", "#b0b8ff", "#6fffe8"],
      organismCount: 3,
      currentSpeed: 1.35,
      swayMultiplier: 1.2,
      depthVignette: 0.56,
      causticStrength: 0.06,
    },
    3: {
      surface: "#051024",
      midwater: "#08223d",
      lower: "#0f3350",
      deep: "#020919",
      glow: "rgba(58, 126, 186, 0.17)",
      haze: "rgba(104, 172, 224, 0.075)",
      reef: "#061f36",
      shelf: "#133b52",
      ray: "#9fd4ff",
      current: "#65b5eb",
      coral: "#4ecde3",
      coralAccent: "#8b8cff",
      particle: "#c2e4ff",
      activeRail: "#6bd5ff",
      atmosphere: "pressure",
      rayAlphaScale: 0.48,
      fishCount: 3,
      fishColors: ["#80cfff", "#99b7ff"],
      organismCount: 8,
      currentSpeed: 0.8,
      swayMultiplier: 0.85,
      depthVignette: 0.76,
      causticStrength: 0.02,
    },
    4: {
      surface: "#051d36",
      midwater: "#0a435a",
      lower: "#0c5e67",
      deep: "#03162c",
      glow: "rgba(38, 188, 192, 0.21)",
      haze: "rgba(86, 228, 218, 0.1)",
      reef: "#07364a",
      shelf: "#175266",
      ray: "#a6fff3",
      current: "#3ef0d8",
      coral: "#42ecd9",
      coralAccent: "#a490ff",
      particle: "#cefff7",
      activeRail: "#5cffe4",
      atmosphere: "tidal",
      rayAlphaScale: 0.9,
      fishCount: 6,
      fishColors: ["#6efbe4", "#9be7ff", "#b8a7ff"],
      organismCount: 4,
      currentSpeed: 1.75,
      swayMultiplier: 1.48,
      depthVignette: 0.54,
      causticStrength: 0.07,
    },
    5: {
      surface: "#090f2b",
      midwater: "#162752",
      lower: "#153d68",
      deep: "#020a1f",
      glow: "rgba(142, 96, 224, 0.24)",
      haze: "rgba(108, 162, 245, 0.1)",
      reef: "#141d44",
      shelf: "#223b5e",
      ray: "#dbc6ff",
      current: "#8fb6ff",
      coral: "#7cf0f2",
      coralAccent: "#c895ff",
      particle: "#e4ddff",
      activeRail: "#8fe9ff",
      atmosphere: "final",
      rayAlphaScale: 1.2,
      fishCount: 6,
      fishColors: ["#8ff5ff", "#d4adff", "#ffe296"],
      organismCount: 7,
      currentSpeed: 1.15,
      swayMultiplier: 1.15,
      depthVignette: 0.62,
      causticStrength: 0.08,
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
  const DISCOVERY_HOTSPOT = Object.freeze({ x: 640, y: 145, radius: 22 });
  const DISPLAY_SCALE_OPTIONS = [1, 0.9, 0.8];
  const COOPERATIVE_ACHIEVEMENTS = Object.freeze([
    {
      id: "coop-teamwork",
      title: "Reef Teamwork",
      description: "Complete a shared team mission.",
    },
    {
      id: "coop-shared-discovery",
      title: "Shared Discovery",
      description: "Record a reef discovery in local co-op.",
    },
    {
      id: "coop-perfect-cooperation",
      title: "Perfect Cooperation",
      description: "Complete a sector with both players contributing and no mistakes.",
    },
    {
      id: "coop-reef-explorer",
      title: "Co-op Reef Explorer",
      description: "Find all five cooperative reef records.",
    },
    {
      id: "coop-completion",
      title: "Cooperative Completion",
      description: "Restore all five sectors together.",
    },
  ]);
  const COOPERATIVE_MISSIONS = Object.freeze([
    {
      id: "team-mission-1",
      title: "Two Currents, One Reef",
      description: "Both players establish a valid connection in the nursery.",
      reward: 80,
      requirement: "both-connect",
    },
    {
      id: "team-mission-2",
      title: "Balanced Charge",
      description: "Both players connect a rail and preserve the required reserve.",
      reward: 100,
      requirement: "both-and-reserve",
    },
    {
      id: "team-mission-3",
      title: "Steady Descent",
      description: "Both players contribute while pressure stays in the safe band.",
      reward: 120,
      requirement: "both-and-pressure",
    },
    {
      id: "team-mission-4",
      title: "Read the Tide Together",
      description: "Both players help route the signal through the open gates.",
      reward: 140,
      requirement: "both-and-gates",
    },
    {
      id: "team-mission-5",
      title: "Final Relay",
      description: "Both players contribute to the last sector without a failed connection.",
      reward: 180,
      requirement: "both-and-clean",
    },
  ]);
  const COOPERATIVE_CHALLENGES = Object.freeze([
    {
      id: "team-challenge-1",
      title: "Clean Current",
      description: "Complete the sector without a failed connection.",
      reward: 50,
      requirement: "no-mistakes",
    },
    {
      id: "team-challenge-2",
      title: "Unaided Team",
      description: "Complete the route without using a hint.",
      reward: 60,
      requirement: "no-hints",
    },
    {
      id: "team-challenge-3",
      title: "Swift Descent",
      description: "Finish with at least 20% of the starting time remaining.",
      reward: 80,
      requirement: "time-buffer",
    },
    {
      id: "team-challenge-4",
      title: "Precise Passage",
      description: "Finish with no more than one failed connection.",
      reward: 90,
      requirement: "one-mistake",
    },
    {
      id: "team-challenge-5",
      title: "Pristine Finale",
      description: "Complete the final route without a failed connection.",
      reward: 120,
      requirement: "no-mistakes",
    },
  ]);
  const TEAM_QUICK_MESSAGES = Object.freeze({
    explore: "Let's explore!",
    progress: "Mission progress!",
    found: "I found something!",
    solve: "Let's solve this!",
    completed: "Challenge completed!",
  });
  const COOPERATIVE_ACHIEVEMENT_IDS = new Set(
    COOPERATIVE_ACHIEVEMENTS.map(({ id }) => id),
  );
  const COOPERATIVE_MISSION_IDS = new Set(
    COOPERATIVE_MISSIONS.map(({ id }) => id),
  );
  const COOPERATIVE_CHALLENGE_IDS = new Set(
    COOPERATIVE_CHALLENGES.map(({ id }) => id),
  );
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
    {
      id: "reef-archivist",
      title: "Reef Archivist",
      description: "Discover all five campaign records.",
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
  const CAMPAIGN_STORY = Object.freeze([
    {
      id: 1,
      introTitle: "A Signal in the Nursery",
      intro:
        "The nursery reef has gone quiet. A faint pulse still reaches the intake, but the autoclave cannot wake until the first safe route is restored.",
      journal:
        "The reef's first pulse returned through a simple relay path. The nursery is alive, and an old shell record hints that the silence began farther offshore.",
      completion:
        "The nursery lights return one by one. A stronger blue current answers from the reef's outer shelf.",
      nextLead: "Follow the blue current into Charged Currents.",
      discovery: {
        id: "echo-shell",
        title: "Echo Shell",
        detail:
          "A tiny shell holds the nursery's last recorded pulse. Its rhythm matches the newly restored intake.",
        color: "#b8fff0",
        glyph: "◈",
      },
      environmentalObject: {
        id: "nursery-coral",
        kind: "coral",
        title: "Glowing Staghorn Cluster",
        detail:
          "Young coral polyps along the nursery shelf flicker in time with the intake pulse, waiting for warm shallow currents.",
        x: 304,
        y: 576,
        radius: 22,
        color: "#6fffe6",
      },
      sideMissions: [
        {
          id: "echo-shell-1",
          title: "Recover the Echo Shell",
          description: "Find the glowing shell and log its nursery pulse.",
          criterion: "discovery",
          reward: 60,
        },
        {
          id: "clean-route-1",
          title: "Clean Current",
          description: "Finish the sector without an invalid connection.",
          criterion: "no-invalid",
          reward: 80,
        },
      ],
    },
    {
      id: 2,
      introTitle: "The Blue Current",
      intro:
        "A charged stream crosses the reef shelf, but mismatched relays bleed its energy away. Trace the compatible cyan route and preserve a reserve for the depths.",
      journal:
        "The cyan route has been stabilized without exhausting the reserve. The current carries a repeating pressure warning from below.",
      completion:
        "The current settles into a steady band. A pressure warning now beats from the dark trench.",
      nextLead: "Descend to the regulator at Pressure Depths.",
      discovery: {
        id: "current-prism",
        title: "Current Prism",
        detail:
          "This prism refracts the charged stream into a clear cyan signature, confirming the safe route through the shelf.",
        color: "#9bdcff",
        glyph: "◇",
      },
      environmentalObject: {
        id: "shelf-crystal",
        kind: "crystal",
        title: "Resonant Quartz Node",
        detail:
          "A natural crystal shard hums when cyan charge flows cleanly along the upper shelf without draining the reserve.",
        x: 966,
        y: 152,
        radius: 22,
        color: "#7be5ff",
      },
      sideMissions: [
        {
          id: "current-prism-2",
          title: "Recover the Current Prism",
          description: "Find the prism that identifies the safe cyan current.",
          criterion: "discovery",
          reward: 60,
        },
        {
          id: "reserve-keeper-2",
          title: "Reserve Keeper",
          description: "Finish with at least two charge units in reserve.",
          criterion: "reserve-two",
          reward: 100,
        },
      ],
    },
    {
      id: 3,
      introTitle: "A Warning Below",
      intro:
        "Pressure is rising around the deep regulator. Keep the chamber within its safe band and restore sterilization before the trench timer expires.",
      journal:
        "The regulator's pressure trace is stable again. Its final reading points toward a pair of gates driven by the same six-beat tide.",
      completion:
        "The deep regulator steadies. Two tide gates begin pulsing in sequence beyond the trench.",
      nextLead: "Time your route through Tidal Barriers.",
      discovery: {
        id: "pressure-tablet",
        title: "Pressure Tablet",
        detail:
          "A carved tablet records the regulator's safe pressure band and the trench's six-beat warning cycle.",
        color: "#b8dfff",
        glyph: "▣",
      },
      environmentalObject: {
        id: "trench-marker",
        kind: "marker",
        title: "Ancient Regulator Buoy",
        detail:
          "Etched depth rings mark where earlier reef engineers calibrated the trench autoclave against rising abyssal pressure.",
        x: 304,
        y: 576,
        radius: 22,
        color: "#93d8ff",
      },
      sideMissions: [
        {
          id: "pressure-tablet-3",
          title: "Recover the Pressure Tablet",
          description: "Find the tablet recording the trench warning cycle.",
          criterion: "discovery",
          reward: 60,
        },
        {
          id: "swift-descent-3",
          title: "Swift Descent",
          description: "Complete the sector within 75% of its starting timer.",
          criterion: "swift-clear",
          reward: 120,
        },
      ],
    },
    {
      id: 4,
      introTitle: "Between the Tides",
      intro:
        "The reef's barriers open in a repeating rhythm. Build the route only when the gates are clear, then carry the signal toward the final chamber.",
      journal:
        "Both tidal gates now answer the same rhythm. Their combined signal has exposed one last autoclave, where charge, pressure, and timing converge.",
      completion:
        "The tide gates open together for the first time in years. A final signal rises from the autoclave chamber.",
      nextLead: "Prepare for the combined systems in The Final Autoclave.",
      discovery: {
        id: "tide-compass",
        title: "Tide Compass",
        detail:
          "Its paired markers align with the upper and lower gate cycle, revealing the safe moment to route the current.",
        color: "#a1fff1",
        glyph: "✧",
      },
      environmentalObject: {
        id: "tidal-fragment",
        kind: "fragment",
        title: "Tidal Gate Conduit",
        detail:
          "Barnacle-covered brass relays echo the six-beat rhythm of the twin reef gates across the channel.",
        x: 966,
        y: 576,
        radius: 22,
        color: "#78ffe8",
      },
      sideMissions: [
        {
          id: "tide-compass-4",
          title: "Recover the Tide Compass",
          description: "Find the compass that tracks both gate rhythms.",
          criterion: "discovery",
          reward: 60,
        },
        {
          id: "precise-network-4",
          title: "Precise Network",
          description: "Finish using exactly the required number of connections.",
          criterion: "exact-connections",
          reward: 140,
        },
      ],
    },
    {
      id: 5,
      introTitle: "The Reef's Last Light",
      intro:
        "The final autoclave combines every system restored so far. Route compatible charge through the pressure controls and wait for the gates to align.",
      journal:
        "The final chamber is stable. The five records describe one continuous reef network: each restored sector carried its signal forward and helped the next one wake.",
      completion:
        "The final autoclave ignites. Charge, pressure, and tide fall into balance, and light travels through the entire reef.",
      nextLead: "",
      finalConclusion:
        "The restored signals form one continuous network. The five sectors were never separate: each carried power forward and helped the next wake. The autoclave is stable, and the reef's living current can flow freely again.",
      discovery: {
        id: "reef-heart",
        title: "Reef Heart",
        detail:
          "A living crystal carries a trace from every restored sector. The whole reef now beats in one continuous rhythm.",
        color: "#e5c4ff",
        glyph: "✦",
      },
      environmentalObject: {
        id: "autoclave-sigil",
        kind: "sigil",
        title: "Sunken Network Sigil",
        detail:
          "Five interlocking stone grooves mirror the sectors of the reef, ready to carry one unified living current.",
        x: 304,
        y: 152,
        radius: 22,
        color: "#d6b8ff",
      },
      sideMissions: [
        {
          id: "reef-heart-5",
          title: "Record the Reef Heart",
          description: "Find the living crystal in the final chamber.",
          criterion: "discovery",
          reward: 60,
        },
        {
          id: "pristine-finale-5",
          title: "Pristine Finale",
          description: "Finish the final sector without an invalid connection.",
          criterion: "no-invalid",
          reward: 180,
        },
      ],
    },
  ]);
  const DISCOVERY_IDS = new Set(
    CAMPAIGN_STORY.map(({ discovery }) => discovery.id),
  );
  const CLUE_IDS = new Set(
    CAMPAIGN_STORY.map(({ environmentalObject }) => environmentalObject.id),
  );
  const SIDE_MISSION_IDS = new Set(
    CAMPAIGN_STORY.flatMap(({ sideMissions }) =>
      sideMissions.map(({ id }) => id),
    ),
  );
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
  const COOPERATIVE_SAVE_KEY = "bioluminescentReefCoopSave";
  const DIFFICULTY_MODIFIERS = Object.freeze({
    EASY: { timerMultiplier: 1.35, hintLimit: 3, reserveBonus: 1 },
    NORMAL: { timerMultiplier: 1, hintLimit: 2, reserveBonus: 0 },
    HARD: { timerMultiplier: 0.85, hintLimit: 1, reserveBonus: -1 },
  });
  const DAILY_CHALLENGES = Object.freeze([
    { id: "clean-routing", title: "Clean Routing", reward: 150 },
    { id: "no-hints", title: "Unaided Dive", reward: 150 },
    { id: "efficient-routing", title: "Efficient Network", reward: 150 },
    { id: "swift-stabilization", title: "Swift Stabilization", reward: 150 },
    { id: "charge-conservation", title: "Charge Conservation", reward: 150 },
  ]);
  const SCREEN_STATES = Object.freeze({
    MAIN_MENU: "MAIN_MENU",
    LEVEL_SELECT: "LEVEL_SELECT",
    GAME_MODE_SELECT: "GAME_MODE_SELECT",
    HOW_TO_PLAY: "HOW_TO_PLAY",
    DAILY_CHALLENGE: "DAILY_CHALLENGE",
    PLAYING: "PLAYING",
    PAUSED: "PAUSED",
    LEVEL_COMPLETE: "LEVEL_COMPLETE",
    DAILY_COMPLETE: "DAILY_COMPLETE",
    GAME_OVER: "GAME_OVER",
    FINAL_VICTORY: "FINAL_VICTORY",
    STORY_INTRO: "STORY_INTRO",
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
    adaptiveDifficultyEnabled: true,
    activeAdaptiveTier: 0,
    activeAdaptiveTimerPercent: 0,
    activeAdaptiveHintBonus: 0,
    activeHintLimit: 2,
    activeMode: "CAMPAIGN",
    selectedGameMode: "CAMPAIGN",
    activePuzzleVariant: "STANDARD",
    activeChallenge: null,
    activeChallengeResult: null,
    invalidConnectionsThisLevel: 0,
    currentAttemptRecorded: false,
    hintsUsedThisLevel: 0,
    comboCount: 0,
    earnedStars: 0,
    statistics: null,
    dailyChallengeCompletions: 0,
    dailyChallenge: null,
    discoveredObjects: [],
    discoveredClues: [],
    completedSideMissions: [],
    dismissedRecommendations: [],
    lastResultFeedback: "",
    cooperativeProgress: null,
    cooperativeRun: null,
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
  let reefFish = [];
  let deepOrganisms = [];
  let currentNodes = [];
  let currentRails = [];
  let currentBarriers = [];
  let hoveredNodeId = null;
  let hoveredEnvironmentalId = null;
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
  let environmentPulse = 0;
  let environmentalEvent = null;
  let schoolEvent = null;
  let schoolEventCooldown = 14;
  let lastTidalGatesOpen = false;
  let lastSterilizationMilestone = 0;
  let nearCompletionNotified = false;
  let mistakeStreakType = "";
  let mistakeStreakCount = 0;
  let shownContextualTips = new Set();
  let slowProgressTipShown = false;
  let longDiveHintOffered = false;
  let playtimeSaveAccumulator = 0;
  let invalidFeedbackCount = 0;
  let lastInvalidFeedbackKey = "";
  let lastInvalidFeedbackAttempt = 0;
  let invalidFeedbackAt = 0;
  let hintedRailIds = new Set();
  const validatedPuzzleLevels = new Set();
  const railPointScratch = { x: 0, y: 0 };
  const reducedMotionPreference =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
  let audioUnavailableWarningShown = false;
  let pendingStoryLevelId = null;
  let pendingStoryMode = "CAMPAIGN";
  let storyOriginScreen = SCREEN_STATES.MAIN_MENU;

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
      gameState.adaptiveDifficultyEnabled = savedData.adaptiveDifficultyEnabled;
      gameState.statistics = savedData.statistics;
      gameState.dailyChallengeCompletions =
        savedData.dailyChallengeCompletions;
      gameState.dailyChallenge = savedData.dailyChallenge;
      gameState.discoveredObjects = savedData.discoveredObjects;
      gameState.discoveredClues = savedData.discoveredClues;
      gameState.completedSideMissions = savedData.completedSideMissions;
      gameState.cooperativeProgress = readCooperativeProgress();
      applyDisplayScale();
      bestScore = savedData.bestScore;
      particles = createParticles();
      bubbles = createBubbles();
      effectParticles = createEffectParticlePool();
      reefFish = createReefFishPool();
      deepOrganisms = createDeepOrganismPool();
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

      if (!hasValidPuzzleSolution(level)) {
        throw new Error(
          `Level ${level.id} has no valid solution under its configured rules.`,
        );
      }
      validatedPuzzleLevels.add(level.id);
    }
  }

  function hasValidPuzzleSolution(level) {
    const nodes = new Map(
      level.nodeConfiguration.nodes.map((node) => [
        node.id,
        {
          ...node,
          chargeType: String(node.chargeType || node.charge || "CYAN").toUpperCase(),
        },
      ]),
    );
    const requirements = level.completionRequirements;
    const connections = level.railConfiguration.connections;
    const maxConnections =
      level.railConfiguration.maxConnectionsPerNode ?? Number.POSITIVE_INFINITY;
    const minimumReserve = requirements.minimumChargeReserve ?? 0;
    const hardReserve =
      Number.isFinite(level.chargeReserve)
        ? level.chargeReserve - (level.id === 5 ? 1 : 0)
        : Number.POSITIVE_INFINITY;
    const validConnections = connections.filter(
      ([startId, endId]) => {
        const start = nodes.get(startId);
        const end = nodes.get(endId);
        const pathOptions =
          level.railConfiguration.paths?.[`${startId}|${endId}`] || {};
        const allowed = pathOptions.allowedChargeTypes || ALL_CHARGE_TYPES;
        return (
          allowed.includes(start.chargeType) &&
          allowed.includes(end.chargeType) &&
          (!requirements.matchingChargeOnly ||
            start.chargeType === end.chargeType ||
            start.type === "filter" ||
            end.type === "filter")
        );
      },
    );
    const requiredCount = requirements.requiredConnections;
    if (validConnections.length < requiredCount) {
      return false;
    }

    if (
      requirements.barriersMustBeOpen &&
      !level.barrierConfiguration.barriers.every(
        (barrier) =>
          ((barrier.phaseOffset || 0) % barrier.period) < barrier.openDuration,
      )
    ) {
      return false;
    }

    function satisfiesRoute(selectedConnections) {
      if (!requirements.sourceTargetPath && !requirements.pressureRange) {
        return true;
      }
      const source = [...nodes.values()].find((node) => node.type === "source");
      const target = [...nodes.values()].find((node) => node.type === "target");
      if (!source || !target) {
        return false;
      }
      const adjacency = new Map([...nodes.keys()].map((id) => [id, []]));
      for (const [startId, endId] of selectedConnections) {
        adjacency.get(startId).push(endId);
        adjacency.get(endId).push(startId);
      }

      const queue = [
        {
          nodeId: source.id,
          hasRegulator: source.type === "regulator",
          visitedNodes: new Set([source.id]),
        },
      ];
      for (let cursor = 0; cursor < queue.length; cursor += 1) {
        const current = queue[cursor];
        if (
          current.nodeId === target.id &&
          (!requirements.pressureRange || current.hasRegulator)
        ) {
          return true;
        }
        for (const nextId of adjacency.get(current.nodeId)) {
          if (current.visitedNodes.has(nextId)) {
            continue;
          }
          const next = nodes.get(nextId);
          const hasRegulator =
            current.hasRegulator || next.type === "regulator";
          const visitedNodes = new Set(current.visitedNodes);
          visitedNodes.add(nextId);
          queue.push({ nodeId: nextId, hasRegulator, visitedNodes });
        }
      }
      return false;
    }

    function chooseConnections(startIndex, selected, degrees, cost) {
      if (selected.length === requiredCount) {
        return (
          hardReserve - cost >= minimumReserve &&
          satisfiesRoute(selected)
        );
      }
      if (validConnections.length - startIndex < requiredCount - selected.length) {
        return false;
      }

      for (
        let index = startIndex;
        index <= validConnections.length - (requiredCount - selected.length);
        index += 1
      ) {
        const connection = validConnections[index];
        const [startId, endId] = connection;
        const startDegree = degrees.get(startId) || 0;
        const endDegree = degrees.get(endId) || 0;
        if (startDegree >= maxConnections || endDegree >= maxConnections) {
          continue;
        }

        const pathOptions =
          level.railConfiguration.paths?.[`${startId}|${endId}`] || {};
        const chargeCost =
          Number.isFinite(pathOptions.chargeCost) && pathOptions.chargeCost > 0
            ? pathOptions.chargeCost
            : 1;
        if (
          hardReserve - (cost + chargeCost) < minimumReserve
        ) {
          continue;
        }

        selected.push(connection);
        degrees.set(startId, startDegree + 1);
        degrees.set(endId, endDegree + 1);
        if (
          chooseConnections(
            index + 1,
            selected,
            degrees,
            cost + chargeCost,
          )
        ) {
          return true;
        }
        selected.pop();
        degrees.set(startId, startDegree);
        degrees.set(endId, endDegree);
      }
      return false;
    }

    return chooseConnections(0, [], new Map(), 0);
  }

  function createEmptyStatistics() {
    return {
      totalLevelsCompleted: 0,
      totalAttempts: 0,
      failedAttempts: 0,
      totalPlaytime: 0,
      totalRetries: 0,
      totalSuccessfulConnections: 0,
      totalHintsUsed: 0,
      totalStarsEarned: 0,
      totalCompletionTime: 0,
      totalLowHintCompletions: 0,
      totalInvalidConnections: 0,
      totalMistakes: 0,
      totalPlaytime: 0,
      totalRetries: 0,
      consecutiveSuccesses: 0,
      mistakesByType: {
        charge: 0,
        gate: 0,
        reserve: 0,
        limit: 0,
        rail: 0,
      },
      recentChallengeIds: [],
      totalChallengesCompleted: 0,
      performanceByLevel: Object.fromEntries(
        LEVEL_CONFIGS.map((level) => [
          level.id,
          {
            attempts: 0,
            completions: 0,
            failures: 0,
            consecutiveFailures: 0,
            consecutiveSuccesses: 0,
            totalCompletionTime: 0,
            totalTimeSpent: 0,
            totalHintsUsed: 0,
            totalInvalidConnections: 0,
            lowHintCompletions: 0,
            bestCompletionTime: null,
            bestStars: 0,
          },
        ]),
      ),
      bestPerformanceByLevel: {},
    };
  }

  function createEmptyCooperativeProgress() {
    return {
      completedLevels: [],
      unlockedLevels: [LEVEL_CONFIGS[0].id],
      teamScore: 0,
      bestScore: 0,
      bestStarsByLevel: {},
      completedMissions: [],
      completedChallenges: [],
      discoveredObjects: [],
      discoveredClues: [],
      achievements: [],
      totals: {
        attempts: 0,
        successfulConnections: 0,
        invalidConnections: 0,
        hintsUsed: 0,
      },
      players: {
        1: { connections: 0, invalidConnections: 0, hintsUsed: 0 },
        2: { connections: 0, invalidConnections: 0, hintsUsed: 0 },
      },
    };
  }

  function normalizeCooperativeProgress(saved) {
    const defaults = createEmptyCooperativeProgress();
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      return defaults;
    }

    const validLevels = new Set(LEVEL_CONFIGS.map(({ id }) => id));
    const savedLevels = new Set(
      Array.isArray(saved.completedLevels)
        ? saved.completedLevels.filter((id) => validLevels.has(id))
        : [],
    );
    const completedLevels = [];
    for (const level of LEVEL_CONFIGS) {
      if (!savedLevels.has(level.id)) {
        break;
      }
      completedLevels.push(level.id);
    }
    const safeCount = (value) =>
      Number.isSafeInteger(value) && value >= 0 ? value : 0;
    const savedPlayers =
      saved.players && typeof saved.players === "object"
        ? saved.players
        : {};
    const savedTotals =
      saved.totals && typeof saved.totals === "object"
        ? saved.totals
        : {};
    const savedStars =
      saved.bestStarsByLevel &&
      typeof saved.bestStarsByLevel === "object" &&
      !Array.isArray(saved.bestStarsByLevel)
        ? saved.bestStarsByLevel
        : {};
    const bestStarsByLevel = {};
    for (const level of LEVEL_CONFIGS) {
      const stars = savedStars[level.id];
      if (Number.isSafeInteger(stars) && stars >= 0 && stars <= 3) {
        bestStarsByLevel[level.id] = stars;
      }
    }
    const uniqueIds = (values, validIds) => [
      ...new Set(
        Array.isArray(values)
          ? values.filter((id) => validIds.has(id))
          : [],
      ),
    ];
    const discoveries = DISCOVERY_IDS;
    const playerStats = (playerId) => {
      const player = savedPlayers[playerId];
      return {
        connections: safeCount(player?.connections),
        invalidConnections: safeCount(player?.invalidConnections),
        hintsUsed: safeCount(player?.hintsUsed),
      };
    };

    return {
      completedLevels,
      unlockedLevels: LEVEL_CONFIGS
        .filter((level) => level.id <= completedLevels.length + 1)
        .map((level) => level.id),
      teamScore: safeCount(saved.teamScore),
      bestScore: safeCount(saved.bestScore),
      bestStarsByLevel,
      completedMissions: uniqueIds(
        saved.completedMissions,
        COOPERATIVE_MISSION_IDS,
      ),
      completedChallenges: uniqueIds(
        saved.completedChallenges,
        COOPERATIVE_CHALLENGE_IDS,
      ),
      discoveredObjects: uniqueIds(saved.discoveredObjects, discoveries),
      discoveredClues: uniqueIds(saved.discoveredClues, CLUE_IDS),
      achievements: uniqueIds(
        saved.achievements,
        COOPERATIVE_ACHIEVEMENT_IDS,
      ),
      totals: {
        attempts: safeCount(savedTotals.attempts),
        successfulConnections: safeCount(savedTotals.successfulConnections),
        invalidConnections: safeCount(savedTotals.invalidConnections),
        hintsUsed: safeCount(savedTotals.hintsUsed),
      },
      players: {
        1: playerStats(1),
        2: playerStats(2),
      },
    };
  }

  function readCooperativeProgress() {
    try {
      const savedText = window.localStorage.getItem(COOPERATIVE_SAVE_KEY);
      return savedText
        ? normalizeCooperativeProgress(JSON.parse(savedText))
        : createEmptyCooperativeProgress();
    } catch (error) {
      console.warn("Unable to load cooperative progress; using defaults.", error);
      return createEmptyCooperativeProgress();
    }
  }

  function saveCooperativeProgress() {
    try {
      window.localStorage.setItem(
        COOPERATIVE_SAVE_KEY,
        JSON.stringify(gameState.cooperativeProgress),
      );
    } catch (error) {
      console.warn("Unable to save cooperative progress.", error);
    }
  }

  function createCooperativeRun() {
    return {
      currentPlayer: 1,
      players: [
        { connections: 0, invalidConnections: 0, hintsUsed: 0 },
        { connections: 0, invalidConnections: 0, hintsUsed: 0 },
      ],
      invalidConnections: 0,
      hintsUsed: 0,
      result: null,
    };
  }

  function getCooperativeMission(levelId) {
    return COOPERATIVE_MISSIONS[levelId - 1] || null;
  }

  function getCooperativeChallenge(levelId) {
    return COOPERATIVE_CHALLENGES[levelId - 1] || null;
  }

  function hasBothPlayersContributed(run = gameState.cooperativeRun) {
    return Boolean(
      run && run.players.every((player) => player.connections > 0),
    );
  }

  function isCooperativeMissionComplete(level, mission, run) {
    if (!mission || !hasBothPlayersContributed(run)) {
      return false;
    }

    switch (mission.requirement) {
      case "both-connect":
        return true;
      case "both-and-reserve":
        return (
          (gameState.chargeReserve ?? 0) >=
          (level.completionRequirements.minimumChargeReserve ?? 0)
        );
      case "both-and-pressure":
        return isPressureWithinRange(level);
      case "both-and-gates":
        return currentBarriers.length > 0 &&
          currentBarriers.every((barrier) => barrier.open);
      case "both-and-clean":
        return run.invalidConnections === 0;
      default:
        return false;
    }
  }

  function isCooperativeChallengeComplete(level, challenge, run) {
    if (!challenge || !run) {
      return false;
    }

    switch (challenge.requirement) {
      case "no-mistakes":
        return run.invalidConnections === 0;
      case "no-hints":
        return run.hintsUsed === 0;
      case "time-buffer":
        return gameState.timer >= gameState.initialTimer * 0.2;
      case "one-mistake":
        return run.invalidConnections <= 1;
      default:
        return false;
    }
  }

  function awardCooperativeAchievement(achievementId) {
    const achievement = COOPERATIVE_ACHIEVEMENTS.find(
      ({ id }) => id === achievementId,
    );
    if (
      !achievement ||
      gameState.cooperativeProgress.achievements.includes(achievementId)
    ) {
      return false;
    }

    gameState.cooperativeProgress.achievements.push(achievementId);
    saveCooperativeProgress();
    playAudioCue("achievement");
    window.reefHud?.notify(
      "achievement-unlocked",
      `Co-op achievement unlocked: ${achievement.title}.`,
      4800,
    );
    return true;
  }

  function getCooperativeDashboard() {
    const progress = gameState.cooperativeProgress;
    const run = gameState.cooperativeRun || createCooperativeRun();
    const level = LEVEL_CONFIGS.find(
      (candidate) => candidate.id === gameState.currentLevel,
    );
    const mission = getCooperativeMission(gameState.currentLevel);
    const challenge = getCooperativeChallenge(gameState.currentLevel);
    const bothContributed = hasBothPlayersContributed(run);
    const missionSaved = progress.completedMissions.includes(mission?.id);
    const challengeSaved = progress.completedChallenges.includes(challenge?.id);
    return {
      currentPlayer: run.currentPlayer,
      players: [1, 2].map((playerId) => ({
        id: playerId,
        connections: run.players[playerId - 1].connections,
        invalidConnections: run.players[playerId - 1].invalidConnections,
        hintsUsed: run.players[playerId - 1].hintsUsed,
        totalConnections: progress.players[playerId].connections,
      })),
      mission: mission
        ? {
            ...mission,
            completed: missionSaved,
            progress: bothContributed
              ? "Both players contributed"
              : `P1 ${run.players[0].connections ? "READY" : "NEEDS A CONNECTION"} · P2 ${run.players[1].connections ? "READY" : "NEEDS A CONNECTION"}`,
          }
        : null,
      challenge: challenge
        ? {
            ...challenge,
            completed: challengeSaved,
            progress: run.result?.challenge?.completed
              ? "COMPLETED THIS DIVE"
              : run.result
                ? "NOT MET THIS DIVE"
                : "CHECKED WHEN THE TEAM COMPLETES THE SECTOR",
          }
        : null,
      teamScore:
        progress.teamScore +
        (gameState.activeMode === "COOP" && !run.result
          ? gameState.score
          : 0),
      discoveriesFound: progress.discoveredObjects.length,
      totalDiscoveries: DISCOVERY_IDS.size,
      challengesCompleted: progress.completedChallenges.length,
      missionsCompleted: progress.completedMissions.length,
      achievements: COOPERATIVE_ACHIEVEMENTS.map((achievement) => ({
        ...achievement,
        earned: progress.achievements.includes(achievement.id),
      })),
      completedLevels: progress.completedLevels.length,
      totalLevels: LEVEL_CONFIGS.length,
      bestScore: progress.bestScore,
      activeMode: gameState.activeMode,
      levelName: level?.name || "",
    };
  }

  function sendTeamMessage(messageId) {
    const message = TEAM_QUICK_MESSAGES[messageId];
    if (gameState.activeMode !== "COOP" || !message) {
      return false;
    }

    window.reefHud?.notify("team-message", message, 5000);
    return true;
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

    const levelId = (seed % LEVEL_CONFIGS.length) + 1;
    const level = LEVEL_CONFIGS.find((configuration) => configuration.id === levelId);
    const availableChallenges = DAILY_CHALLENGES.filter(
      (challenge) =>
        challenge.id !== "charge-conservation" ||
        Number.isFinite(level.chargeReserve),
    );
    const selectedChallenge =
      availableChallenges[(seed >>> 4) % availableChallenges.length];

    return {
      date: dateKey,
      seed,
      levelId,
      challengeId: selectedChallenge.id,
      challengeTitle: selectedChallenge.title,
      challengeObjective: getOptionalChallengeObjective(
        selectedChallenge.id,
        level,
      ),
      challengeReward: selectedChallenge.reward,
      layoutVariant: getPuzzleLayoutVariant(seed),
    };
  }

  function getOptionalChallengeObjective(challengeId, level) {
    const requiredConnections = level.completionRequirements.requiredConnections;
    switch (challengeId) {
      case "clean-routing":
        return "Complete the dive without an invalid connection.";
      case "no-hints":
        return "Complete the dive without requesting a hint.";
      case "efficient-routing":
        return `Use exactly ${requiredConnections} connections.`;
      case "swift-stabilization":
        return `Stabilize the network within ${level.timerEnabled ? Math.round(level.timeLimit * 0.85) : 90} seconds.`;
      case "charge-conservation":
        return "Use only mission-required rails and preserve charge above the mission minimum.";
      default:
        return "Complete the sector objective.";
    }
  }

  function createDailyChallengeRecord(dateKey) {
    const definition = createDailyChallengeDefinition(dateKey);
    if (!definition) {
      throw new Error(`Invalid daily challenge date: ${dateKey}`);
    }

    return {
      ...definition,
      completed: false,
      challengeCompleted: false,
      challengeRewardClaimed: false,
      attempts: 0,
      failures: 0,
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
      failures: safeCount(saved.failures),
      hintsUsed: safeCount(saved.hintsUsed),
      bestScore: safeCount(saved.bestScore),
      bestStars: Math.min(3, safeCount(saved.bestStars)),
      challengeCompleted:
        saved.challengeId === challenge.challengeId &&
        saved.challengeCompleted === true,
      challengeRewardClaimed:
        saved.challengeId === challenge.challengeId &&
        saved.challengeRewardClaimed === true,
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
    const savedLevelStatistics =
      statistics.performanceByLevel &&
      typeof statistics.performanceByLevel === "object" &&
      !Array.isArray(statistics.performanceByLevel)
        ? statistics.performanceByLevel
        : {};
    const safeCount = (value, fallback = 0) =>
      Number.isSafeInteger(value) && value >= 0 ? value : fallback;
    const safeDuration = (value) =>
      Number.isFinite(value) && value >= 0 ? value : 0;
    const performanceByLevel = {};

    for (const level of LEVEL_CONFIGS) {
      const performance = savedPerformance[level.id];
      const levelStatistics = savedLevelStatistics[level.id];
      const legacyCompletion = completedLevels.includes(level.id) ? 1 : 0;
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
          elapsedTime: safeDuration(performance.elapsedTime),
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
          elapsedTime: 0,
          hintsUsed: 0,
          difficultyMode: "NORMAL",
        };
      }

      performanceByLevel[level.id] = {
        attempts: safeCount(
          levelStatistics?.attempts,
          legacyCompletion,
        ),
        completions: safeCount(
          levelStatistics?.completions,
          legacyCompletion,
        ),
        failures: safeCount(levelStatistics?.failures),
        consecutiveFailures: Math.min(
          3,
          safeCount(levelStatistics?.consecutiveFailures),
        ),
        consecutiveSuccesses: safeCount(levelStatistics?.consecutiveSuccesses),
        totalCompletionTime: safeDuration(
          levelStatistics?.totalCompletionTime,
        ),
        totalTimeSpent: safeDuration(
          levelStatistics?.totalTimeSpent,
        ),
        totalHintsUsed: safeCount(levelStatistics?.totalHintsUsed),
        totalInvalidConnections: safeCount(
          levelStatistics?.totalInvalidConnections,
        ),
        lowHintCompletions: safeCount(
          levelStatistics?.lowHintCompletions,
        ),
        bestCompletionTime:
          Number.isFinite(levelStatistics?.bestCompletionTime) &&
          levelStatistics.bestCompletionTime >= 0
            ? levelStatistics.bestCompletionTime
            : null,
        bestStars: Math.min(3, safeCount(levelStatistics?.bestStars)),
      };
    }

    const totalStarsEarned = Object.values(bestPerformanceByLevel).reduce(
      (total, performance) => total + performance.stars,
      0,
    );
    return {
      totalLevelsCompleted: safeCount(
        statistics.totalLevelsCompleted,
        completedLevels.length,
      ),
      totalAttempts: safeCount(statistics.totalAttempts),
      failedAttempts: safeCount(statistics.failedAttempts),
      totalPlaytime: safeDuration(statistics.totalPlaytime),
      totalRetries: safeCount(
        statistics.totalRetries,
        Math.max(0, safeCount(statistics.totalAttempts) - completedLevels.length),
      ),
      totalSuccessfulConnections: safeCount(
        statistics.totalSuccessfulConnections,
      ),
      totalHintsUsed: safeCount(statistics.totalHintsUsed),
      totalStarsEarned: safeCount(statistics.totalStarsEarned, totalStarsEarned),
      totalCompletionTime: safeDuration(statistics.totalCompletionTime),
      totalLowHintCompletions: safeCount(
        statistics.totalLowHintCompletions,
      ),
      totalInvalidConnections: safeCount(statistics.totalInvalidConnections),
      totalMistakes: safeCount(
        statistics.totalMistakes,
        safeCount(statistics.totalInvalidConnections),
      ),
      totalPlaytime: safeDuration(statistics.totalPlaytime),
      totalRetries: safeCount(
        statistics.totalRetries,
        Math.max(
          0,
          safeCount(statistics.totalAttempts) -
            safeCount(statistics.totalLevelsCompleted, completedLevels.length),
        ),
      ),
      consecutiveSuccesses: safeCount(statistics.consecutiveSuccesses),
      mistakesByType: {
        charge: safeCount(statistics.mistakesByType?.charge),
        gate: safeCount(statistics.mistakesByType?.gate),
        reserve: safeCount(statistics.mistakesByType?.reserve),
        limit: safeCount(statistics.mistakesByType?.limit),
        rail: safeCount(statistics.mistakesByType?.rail),
      },
      recentChallengeIds: Array.isArray(statistics.recentChallengeIds)
        ? statistics.recentChallengeIds.filter((id) => typeof id === "string").slice(-6)
        : [],
      totalChallengesCompleted: safeCount(
        statistics.totalChallengesCompleted,
      ),
      performanceByLevel,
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
      adaptiveDifficultyEnabled: true,
      statistics: createEmptyStatistics(),
      dailyChallengeCompletions: 0,
      dailyChallenge: createDailyChallengeRecord(today),
      discoveredObjects: [],
      discoveredClues: [],
      completedSideMissions: [],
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
      const discoveredObjects = [
        ...new Set(
          Array.isArray(saved.discoveredObjects)
            ? saved.discoveredObjects.filter((id) => DISCOVERY_IDS.has(id))
            : [],
        ),
      ];
      const discoveredClues = [
        ...new Set(
          Array.isArray(saved.discoveredClues)
            ? saved.discoveredClues.filter((id) => CLUE_IDS.has(id))
            : [],
        ),
      ];
      const completedSideMissions = [
        ...new Set(
          Array.isArray(saved.completedSideMissions)
            ? saved.completedSideMissions.filter((id) =>
                SIDE_MISSION_IDS.has(id),
              )
            : [],
        ),
      ];
      if (discoveredObjects.length === DISCOVERY_IDS.size) {
        achievements.add("reef-archivist");
      }

      return {
        unlockedLevels: unlockedLevels.sort((a, b) => a - b),
        completedLevels: completedLevels.sort((a, b) => a - b),
        achievements: [...achievements],
        bestScore:
          Number.isFinite(saved.bestScore) && saved.bestScore >= 0
            ? Math.min(1000000000, Math.floor(saved.bestScore))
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
        adaptiveDifficultyEnabled:
          typeof saved.adaptiveDifficultyEnabled === "boolean"
            ? saved.adaptiveDifficultyEnabled
            : true,
        statistics,
        dailyChallengeCompletions:
          Number.isSafeInteger(saved.dailyChallengeCompletions) &&
          saved.dailyChallengeCompletions >= 0
            ? saved.dailyChallengeCompletions
            : 0,
        dailyChallenge,
        discoveredObjects,
        discoveredClues,
        completedSideMissions,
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
          adaptiveDifficultyEnabled: gameState.adaptiveDifficultyEnabled,
          statistics: gameState.statistics,
          dailyChallengeCompletions:
            gameState.dailyChallengeCompletions,
          dailyChallenge: gameState.dailyChallenge,
          discoveredObjects: gameState.discoveredObjects,
          discoveredClues: gameState.discoveredClues,
          completedSideMissions: gameState.completedSideMissions,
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

  function isLevelAvailable(levelId, mode = gameState.selectedGameMode) {
    if (mode === "PRACTICE") {
      return LEVEL_CONFIGS.some((level) => level.id === levelId);
    }
    if (mode === "COOP") {
      return gameState.cooperativeProgress.unlockedLevels.includes(levelId);
    }
    return (
      mode === "CAMPAIGN" && gameState.unlockedLevels.includes(levelId)
    );
  }

  function selectGameMode(mode) {
    if (!["CAMPAIGN", "COOP", "PRACTICE"].includes(mode)) {
      return false;
    }
    gameState.selectedGameMode = mode;
    return showScreen(SCREEN_STATES.LEVEL_SELECT);
  }

  function startLevel(levelId, mode = "CAMPAIGN") {
    if (!isLevelAvailable(levelId, mode)) {
      return false;
    }

    if (
      gameState.activeMode === "CAMPAIGN" &&
      !gameState.currentAttemptRecorded &&
      [SCREEN_STATES.PLAYING, SCREEN_STATES.PAUSED].includes(
        gameState.currentScreen,
      )
    ) {
      recordCampaignFailure();
    }

    storyOriginScreen =
      gameState.currentScreen === SCREEN_STATES.LEVEL_SELECT
        ? SCREEN_STATES.LEVEL_SELECT
        : SCREEN_STATES.MAIN_MENU;
    pendingStoryLevelId = levelId;
    pendingStoryMode = mode;
    gameState.currentLevel = levelId;
    gameState.selectedGameMode = mode;
    gameState.activeMode = mode;
    gameState.currentScreen = SCREEN_STATES.STORY_INTRO;
    gameState.isRunning = false;
    gameState.isPaused = false;
    gameState.gameOver = false;
    gameState.isVictory = false;
    window.reefHud?.update();
    return true;
  }

  function continueStory() {
    if (
      gameState.currentScreen !== SCREEN_STATES.STORY_INTRO ||
      pendingStoryLevelId === null ||
      !isLevelAvailable(pendingStoryLevelId, pendingStoryMode)
    ) {
      return false;
    }

    const levelId = pendingStoryLevelId;
    const mode = pendingStoryMode;
    pendingStoryLevelId = null;
    pendingStoryMode = "CAMPAIGN";
    return loadLevel(levelId, mode);
  }

  function cancelStoryIntro() {
    if (gameState.currentScreen !== SCREEN_STATES.STORY_INTRO) {
      return false;
    }

    pendingStoryLevelId = null;
    pendingStoryMode = "CAMPAIGN";
    return showScreen(storyOriginScreen);
  }

  function getStoryBriefing(levelId = gameState.currentLevel) {
    const story = CAMPAIGN_STORY.find((entry) => entry.id === levelId);
    const level = LEVEL_CONFIGS.find((entry) => entry.id === levelId);
    if (!story || !level) {
      return null;
    }

    const unlocked = gameState.unlockedLevels.includes(levelId);
    const previewUnlocked =
      unlocked ||
      (gameState.activeMode === "PRACTICE" && gameState.currentLevel === levelId);
    const completed = gameState.completedLevels.includes(levelId);
    const isCurrent =
      gameState.currentLevel === levelId &&
      ["CAMPAIGN", "COOP", "PRACTICE"].includes(gameState.activeMode);
    const isCampaignCurrent =
      gameState.currentLevel === levelId &&
      gameState.activeMode === "CAMPAIGN";
    const campaignDiscoveryFound = gameState.discoveredObjects.includes(
      story.discovery.id,
    );
    const teamDiscoveryFound =
      gameState.cooperativeProgress.discoveredObjects.includes(
        story.discovery.id,
      );
    const discoveryFound = campaignDiscoveryFound || teamDiscoveryFound;
    const campaignClueFound = gameState.discoveredClues.includes(
      story.environmentalObject.id,
    );
    const teamClueFound =
      gameState.cooperativeProgress.discoveredClues.includes(
        story.environmentalObject.id,
      );
    const clueFound = campaignClueFound || teamClueFound;
    const cooperativeMission = getCooperativeMission(levelId);
    const cooperativeChallenge = getCooperativeChallenge(levelId);
    const cooperativeUnlocked =
      gameState.cooperativeProgress.unlockedLevels.includes(levelId);
    return {
      id: levelId,
      name: level.name,
      title: previewUnlocked
        ? story.introTitle
        : `SEALED RECORD // SECTOR ${levelId}`,
      intro: previewUnlocked
        ? story.intro
        : "Complete the previous sector to access this story record.",
      journalEntry: unlocked
        ? completed
          ? story.journal
          : story.intro
        : "This story record is sealed.",
      completion: completed ? story.completion : "",
      nextLead: completed ? story.nextLead : "",
      finalConclusion:
        completed && levelId === LEVEL_CONFIGS.length
          ? story.finalConclusion
          : "",
      unlocked,
      completed,
      mainMission: {
        title: previewUnlocked ? `Restore ${level.name}` : "Sealed main mission",
        description: previewUnlocked
          ? level.objective
          : "Complete the previous sector to reveal this mission.",
        status: completed
          ? "COMPLETED"
          : !previewUnlocked
            ? "LOCKED"
            : isCurrent
              ? "IN PROGRESS"
              : "AVAILABLE",
      },
      sideMissions: story.sideMissions.map((mission) => {
        const missionCompleted = gameState.completedSideMissions.includes(
          mission.id,
        );
        const conditionMet =
          isCampaignCurrent &&
          (mission.criterion === "discovery" ||
            [
              SCREEN_STATES.PLAYING,
              SCREEN_STATES.PAUSED,
              SCREEN_STATES.LEVEL_COMPLETE,
              SCREEN_STATES.FINAL_VICTORY,
            ].includes(gameState.currentScreen)) &&
          isSideMissionConditionMet(levelId, mission);
        return {
          id: mission.id,
          title: unlocked ? mission.title : "Sealed side mission",
          description: unlocked
            ? mission.description
            : "Complete the previous sector to reveal this optional mission.",
          reward: unlocked ? mission.reward : 0,
          completed: unlocked && missionCompleted,
          status: missionCompleted
            ? unlocked
              ? "COMPLETED"
              : "LOCKED"
            : !unlocked
              ? "LOCKED"
              : conditionMet
                ? "OBJECTIVE MET · CLEAR TO CLAIM"
                : "IN PROGRESS",
        };
      }),
      discovery: {
        id: story.discovery.id,
        title: unlocked
          ? discoveryFound
            ? story.discovery.title
            : "Uncatalogued Signal"
          : "Sealed Signal",
        detail: unlocked
          ? discoveryFound
            ? `${story.discovery.detail}${teamDiscoveryFound ? " Recorded by a local co-op team." : ""}`
            : "A faint bioluminescent marker is hidden in this sector. Find it during an active campaign dive."
          : "Complete the previous sector to access this discovery record.",
        found: discoveryFound,
        foundByTeam: teamDiscoveryFound,
        unlocked,
      },
      environmentalClue: {
        id: story.environmentalObject.id,
        title: unlocked
          ? clueFound
            ? story.environmentalObject.title
            : "Unexamined Reef Feature"
          : "Sealed Reef Feature",
        detail: unlocked
          ? clueFound
            ? `${story.environmentalObject.detail}${teamClueFound && !campaignClueFound ? " Examined by a local co-op team." : ""}`
            : "Inspect the glowing reef formation in this sector's margin to record an environmental note."
          : "Complete the previous sector to examine this reef feature.",
        found: clueFound,
        unlocked,
      },
      cooperativeMission: {
        title: unlocked ? cooperativeMission.title : "Sealed team mission",
        description: unlocked
          ? cooperativeMission.description
          : "Complete the previous sector to reveal this team mission.",
        status: !unlocked || !cooperativeUnlocked
          ? "LOCKED"
          : gameState.cooperativeProgress.completedMissions.includes(
                cooperativeMission.id,
              )
            ? "COMPLETED"
            : "AVAILABLE",
        reward: unlocked ? cooperativeMission.reward : 0,
      },
      cooperativeChallenge: {
        title: unlocked ? cooperativeChallenge.title : "Sealed team challenge",
        description: unlocked
          ? cooperativeChallenge.description
          : "Complete the previous sector to reveal this team challenge.",
        status: !unlocked || !cooperativeUnlocked
          ? "LOCKED"
          : gameState.cooperativeProgress.completedChallenges.includes(
                cooperativeChallenge.id,
              )
            ? "COMPLETED"
            : "AVAILABLE",
        reward: unlocked ? cooperativeChallenge.reward : 0,
      },
    };
  }

  function getCampaignJournal() {
    return CAMPAIGN_STORY.map(({ id }) => getStoryBriefing(id));
  }

  function getCampaignSummary() {
    const bestStars = LEVEL_CONFIGS.reduce(
      (total, level) =>
        total +
        (gameState.statistics.bestPerformanceByLevel[level.id]?.stars || 0),
      0,
    );
    const bestPerformanceByLevel = LEVEL_CONFIGS.map((level) => {
      const performance =
        gameState.statistics.bestPerformanceByLevel[level.id] || null;
      return {
        levelId: level.id,
        name: level.name,
        stars: performance?.stars || 0,
        score: performance?.score || 0,
        elapsedTime: performance?.elapsedTime || 0,
      };
    });
    return {
      levelsCompleted: gameState.completedLevels.length,
      mainMissionsCompleted: gameState.completedLevels.length,
      sideMissionsCompleted: gameState.completedSideMissions.length,
      totalMissionsCompleted:
        gameState.completedLevels.length +
        gameState.completedSideMissions.length,
      discoveriesFound: gameState.discoveredObjects.length,
      totalDiscoveries: DISCOVERY_IDS.size,
      cluesFound: gameState.discoveredClues.length,
      totalClues: CLUE_IDS.size,
      bestStars,
      totalBestStars: LEVEL_CONFIGS.length * 3,
      bestScore,
      bestPerformanceByLevel,
      achievements: gameState.achievements.length,
      cooperativeMissionsCompleted:
        gameState.cooperativeProgress.completedMissions.length,
      cooperativeChallengesCompleted:
        gameState.cooperativeProgress.completedChallenges.length,
    };
  }

  function collectCurrentDiscovery() {
    const story = CAMPAIGN_STORY[gameState.currentLevel - 1];
    const isCampaign = gameState.activeMode === "CAMPAIGN";
    const isCooperative = gameState.activeMode === "COOP";
    const discoveries = isCampaign
      ? gameState.discoveredObjects
      : gameState.cooperativeProgress.discoveredObjects;
    if (
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning ||
      (!isCampaign && !isCooperative) ||
      !story ||
      discoveries.includes(story.discovery.id)
    ) {
      return false;
    }

    discoveries.push(story.discovery.id);
    environmentPulse = 1;
    triggerEnvironmentalEvent("bioluminescent-bloom", {
      x: DISCOVERY_HOTSPOT.x,
      y: DISCOVERY_HOTSPOT.y,
      color: story.discovery.color,
      duration: 2.2,
      intensity: 0.9,
    });
    emitEffectParticles(
      640,
      145,
      22,
      story.discovery.color,
      52,
    );
    if (isCampaign) {
      saveGameData();
    } else {
      saveCooperativeProgress();
      awardCooperativeAchievement("coop-shared-discovery");
      if (discoveries.length === DISCOVERY_IDS.size) {
        awardCooperativeAchievement("coop-reef-explorer");
      }
    }
    window.reefHud?.notify(
      "discovery-found",
      `Discovery logged: ${story.discovery.title}. Read its entry in the field journal.`,
      4200,
    );
    if (isCampaign && discoveries.length === DISCOVERY_IDS.size) {
      awardAchievement("reef-archivist");
    }
    window.reefHud?.update();
    return true;
  }

  function isEnvironmentalClueCollected(clueId) {
    if (gameState.activeMode === "COOP") {
      return gameState.cooperativeProgress.discoveredClues.includes(clueId);
    }
    if (gameState.activeMode === "CAMPAIGN") {
      return gameState.discoveredClues.includes(clueId);
    }
    return false;
  }

  function collectEnvironmentalClue() {
    const story = CAMPAIGN_STORY[gameState.currentLevel - 1];
    const clue = story?.environmentalObject;
    if (
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning ||
      !clue
    ) {
      return false;
    }

    const isCampaign = gameState.activeMode === "CAMPAIGN";
    const isCooperative = gameState.activeMode === "COOP";
    if (!isCampaign && !isCooperative) {
      return false;
    }

    const clues = isCampaign
      ? gameState.discoveredClues
      : gameState.cooperativeProgress.discoveredClues;
    if (clues.includes(clue.id)) {
      return false;
    }

    clues.push(clue.id);
    environmentPulse = 1;
    playAudioCue("connect");
    triggerEnvironmentalEvent("bioluminescent-bloom", {
      x: clue.x,
      y: clue.y,
      color: clue.color,
      duration: 2.1,
      intensity: 0.85,
    });
    emitEffectParticles(clue.x, clue.y, 18, clue.color, 46);
    if (isCampaign) {
      saveGameData();
    } else {
      saveCooperativeProgress();
    }
    window.reefHud?.notify(
      "discovery-found",
      `${clue.title}: ${clue.detail}`,
      5200,
    );
    window.reefHud?.update();
    return true;
  }

  function isSideMissionConditionMet(levelId, mission) {
    const level = LEVEL_CONFIGS.find((entry) => entry.id === levelId);
    if (!level) {
      return false;
    }

    switch (mission.criterion) {
      case "discovery":
        return gameState.discoveredObjects.includes(
          CAMPAIGN_STORY[levelId - 1].discovery.id,
        );
      case "no-invalid":
        return gameState.invalidConnectionsThisLevel === 0;
      case "reserve-two":
        return gameState.chargeReserve !== null && gameState.chargeReserve >= 2;
      case "swift-clear":
        return (
          gameState.initialTimer > 0 &&
          gameState.levelElapsedTime <= gameState.initialTimer * 0.75
        );
      case "exact-connections":
        return (
          gameState.activeConnections ===
          level.completionRequirements.requiredConnections
        );
      default:
        return false;
    }
  }

  function completeSideMissions(level) {
    const story = CAMPAIGN_STORY[level.id - 1];
    let rewardTotal = 0;
    const completedTitles = [];
    for (const mission of story.sideMissions) {
      if (
        gameState.completedSideMissions.includes(mission.id) ||
        !isSideMissionConditionMet(level.id, mission)
      ) {
        continue;
      }

      gameState.completedSideMissions.push(mission.id);
      rewardTotal += mission.reward;
      completedTitles.push(mission.title);
    }
    gameState.score += rewardTotal;
    return { rewardTotal, completedTitles };
  }

  function getAdaptiveSupportTier(levelId) {
    if (!gameState.adaptiveDifficultyEnabled) {
      return 0;
    }

    const levelStats =
      gameState.statistics.performanceByLevel[levelId] || {};
    let tier = Math.min(3, levelStats.consecutiveFailures || 0);
    if (
      (levelStats.attempts || 0) >= 2 &&
      (levelStats.totalInvalidConnections || 0) / Math.max(1, levelStats.attempts) >= 4
    ) {
      tier = Math.max(tier, 1);
    }
    const previousLevel = LEVEL_CONFIGS.find(
      (level) => level.id === levelId - 1,
    );
    if (!previousLevel) {
      return tier;
    }

    const previousStats =
      gameState.statistics.performanceByLevel[previousLevel.id] || {};
    const previousBest =
      gameState.statistics.bestPerformanceByLevel[previousLevel.id];
    if (previousStats.consecutiveFailures > 0) {
      tier = Math.max(tier, Math.min(2, previousStats.consecutiveFailures));
    }
    if (
      previousBest &&
      (previousBest.hintsUsed >=
        DIFFICULTY_MODIFIERS[previousBest.difficultyMode].hintLimit ||
        previousBest.elapsedTime >
          (previousLevel.timerEnabled ? previousLevel.timeLimit * 0.75 : 90))
    ) {
      tier = Math.max(tier, 1);
    }
    return Math.min(3, tier);
  }

  function getDifficultySettings(level) {
    const mode = gameState.activeDifficultyMode;
    const modifiers = DIFFICULTY_MODIFIERS[mode];
    const tier = getAdaptiveSupportTier(level.id);
    const timerBonusPerTier =
      mode === "EASY" ? 0.03 : mode === "NORMAL" ? 0.05 : 0.025;
    const timerBonus = level.timerEnabled
      ? Math.min(mode === "HARD" ? 0.075 : 0.15, tier * timerBonusPerTier)
      : 0;
    const hintBonus = mode !== "HARD" && tier >= 2 ? 1 : 0;
    const baseReserve = Number.isFinite(level.chargeReserve)
      ? level.chargeReserve
      : null;
    const reserveAdjustment =
      baseReserve === null ||
      (mode === "HARD" && level.id !== 5)
        ? 0
        : modifiers.reserveBonus;

    gameState.activeAdaptiveTier = tier;
    gameState.activeAdaptiveTimerPercent = Math.round(timerBonus * 100);
    gameState.activeAdaptiveHintBonus = hintBonus;
    gameState.activeHintLimit = modifiers.hintLimit + hintBonus;
    return {
      timer: level.timerEnabled
        ? Math.round(
            level.timeLimit * modifiers.timerMultiplier * (1 + timerBonus),
          )
        : level.timeLimit,
      hintLimit: gameState.activeHintLimit,
      reserve:
        baseReserve === null
          ? null
          : Math.max(0, baseReserve + reserveAdjustment),
    };
  }

  function createSeededPuzzleVariant(level, seed) {
    if (!validatedPuzzleLevels.has(level.id)) {
      throw new Error(`Level ${level.id} has not passed solution validation.`);
    }

    const orientation = (seed >>> 0) & 3;
    const mirrorHorizontal = (orientation & 1) === 1;
    const mirrorVertical = (orientation & 2) === 2;
    const transformX = (x) => (mirrorHorizontal ? WIDTH - x : x);
    const transformY = (y) => (mirrorVertical ? HEIGHT + 20 - y : y);
    const variant = {
      ...level,
      layoutVariant: getPuzzleLayoutVariant(seed),
      nodeConfiguration: {
        ...level.nodeConfiguration,
        nodes: level.nodeConfiguration.nodes.map((node) => ({
          ...node,
          x: transformX(node.x),
          y: transformY(node.y),
        })),
      },
      railConfiguration: {
        ...level.railConfiguration,
        connections: level.railConfiguration.connections.map((connection) => [
          ...connection,
        ]),
        paths: Object.fromEntries(
          Object.entries(level.railConfiguration.paths || {}).map(
            ([key, path]) => [
              key,
              {
                ...path,
                ...(path.controlPoint
                  ? {
                      controlPoint: {
                        ...path.controlPoint,
                        x: transformX(path.controlPoint.x),
                        y: transformY(path.controlPoint.y),
                      },
                    }
                  : {}),
              },
            ],
          ),
        ),
      },
    };

    if (
      !isValidPuzzleVariant(
        level,
        variant,
        mirrorHorizontal,
        mirrorVertical,
      )
    ) {
      throw new Error(`Generated layout for level ${level.id} is invalid.`);
    }
    return variant;
  }

  function getPuzzleLayoutVariant(seed) {
    return ["STANDARD", "MIRRORED", "VERTICAL FLIP", "ROTATED"][
      (seed >>> 0) & 3
    ];
  }

  function isValidPuzzleVariant(
    base,
    variant,
    mirrorHorizontal,
    mirrorVertical,
  ) {
    if (
      base.id !== variant.id ||
      base.completionRequirements !== variant.completionRequirements ||
      base.railConfiguration.connections.length !==
        variant.railConfiguration.connections.length ||
      base.nodeConfiguration.nodes.length !== variant.nodeConfiguration.nodes.length
    ) {
      return false;
    }

    const baseNodes = new Map(
      base.nodeConfiguration.nodes.map((node) => [node.id, node]),
    );
    for (const node of variant.nodeConfiguration.nodes) {
      const original = baseNodes.get(node.id);
      if (
        !original ||
        node.type !== original.type ||
        String(node.chargeType || node.charge).toUpperCase() !==
          String(original.chargeType || original.charge).toUpperCase() ||
        node.x !==
          (mirrorHorizontal ? WIDTH - original.x : original.x) ||
        node.y !==
          (mirrorVertical ? HEIGHT + 20 - original.y : original.y) ||
        node.x < 260 ||
        node.x > WIDTH - 260 ||
        node.y < 160 ||
        node.y > HEIGHT - 80
      ) {
        return false;
      }
    }

    return base.railConfiguration.connections.every(
      (connection, index) =>
        connection[0] === variant.railConfiguration.connections[index][0] &&
        connection[1] === variant.railConfiguration.connections[index][1],
    );
  }

  function generatePuzzleVariation(levelId, seed) {
    const level = LEVEL_CONFIGS.find((candidate) => candidate.id === levelId);
    if (!level || !Number.isSafeInteger(seed) || seed < 0) {
      return null;
    }
    return createSeededPuzzleVariant(level, seed);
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
      !["CAMPAIGN", "DAILY", "COOP", "PRACTICE"].includes(mode) ||
      (mode === "CAMPAIGN" &&
        !isLevelAvailable(levelId, "CAMPAIGN")) ||
      (mode === "COOP" && !isLevelAvailable(levelId, "COOP"))
    ) {
      return false;
    }
    if (mode === "DAILY") {
      const challenge = ensureCurrentDailyChallenge();
      if (challenge.levelId !== levelId) {
        return false;
      }
    }
    if (
      gameState.activeMode === "CAMPAIGN" &&
      !gameState.currentAttemptRecorded &&
      [SCREEN_STATES.PLAYING, SCREEN_STATES.PAUSED].includes(
        gameState.currentScreen,
      )
    ) {
      recordCampaignFailure();
    }

    const challenge =
      mode === "DAILY" ? gameState.dailyChallenge : null;
    const activeLevel = challenge
      ? createSeededPuzzleVariant(level, challenge.seed)
      : level;
    gameState.currentLevel = level.id;
    gameState.activeMode = mode;
    if (mode === "CAMPAIGN" || mode === "COOP" || mode === "PRACTICE") {
      gameState.selectedGameMode = mode;
    }
    gameState.activeDifficultyMode = gameState.difficultyMode;
    gameState.activeChallenge = challenge
      ? {
          id: challenge.challengeId,
          title: challenge.challengeTitle,
          objective: challenge.challengeObjective,
          reward: challenge.challengeReward,
        }
      : null;
    gameState.activeChallengeResult = null;
    gameState.cooperativeRun =
      mode === "COOP" ? createCooperativeRun() : null;
    gameState.activePuzzleVariant =
      activeLevel.layoutVariant || "STANDARD";
    gameState.currentAttemptRecorded = false;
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
    gameState.invalidConnectionsThisLevel = 0;
    gameState.comboCount = 0;
    gameState.earnedStars = 0;
    gameState.selectedNode = null;
    currentNodes = activeLevel.nodeConfiguration.nodes.map(createNode);
    currentRails = createLevelRails(activeLevel, currentNodes);
    currentBarriers = createLevelBarriers(activeLevel, currentRails);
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
    hoveredEnvironmentalId = null;
    environmentPulse = 0;
    environmentalEvent = null;
    schoolEvent = null;
    schoolEventCooldown = 12;
    lastTidalGatesOpen = false;
    lastSterilizationMilestone = 0;
    nearCompletionNotified = false;
    mistakeStreakType = "";
    mistakeStreakCount = 0;
    shownContextualTips = new Set();
    slowProgressTipShown = false;
    gameState.lastResultFeedback = "";
    longDiveHintOffered = false;
    playtimeSaveAccumulator = 0;
    invalidFeedbackCount = 0;
    lastInvalidFeedbackKey = "";
    lastInvalidFeedbackAttempt = 0;
    invalidFeedbackAt = 0;
    hintedRailIds = new Set();
    canvas.style.cursor = "default";
    gameState.isRunning = true;
    gameState.isPaused = false;
    gameState.gameOver = false;
    gameState.isVictory = false;
    if (mode === "DAILY") {
      gameState.dailyChallenge.attempts += 1;
    } else if (mode === "CAMPAIGN") {
      const levelStats = gameState.statistics.performanceByLevel[level.id];
      if (levelStats.attempts > 0) {
        gameState.statistics.totalRetries += 1;
      }
      gameState.statistics.totalAttempts += 1;
      levelStats.attempts += 1;
    } else if (mode === "COOP") {
      gameState.cooperativeProgress.totals.attempts += 1;
      saveCooperativeProgress();
    }
    if (mode === "CAMPAIGN" || mode === "DAILY") {
      saveGameData();
    }
    requestAnimationFrame(() => canvas.focus({ preventScroll: true }));
    animateLevelTransition();
    window.reefHud?.notify("level-guidance", level.objective, 4500);
    if (gameState.activeAdaptiveTier > 0) {
      const adjustments = [
        gameState.activeAdaptiveTimerPercent > 0
          ? `+${gameState.activeAdaptiveTimerPercent}% time`
          : "",
        gameState.activeAdaptiveHintBonus > 0
          ? `+${gameState.activeAdaptiveHintBonus} hint`
          : "",
      ].filter(Boolean);
      if (adjustments.length > 0) {
        window.reefHud?.notify(
          "adaptive-support",
          `Adaptive support: ${adjustments.join(", ")}. ${gameState.activeDifficultyMode} mode remains selected.`,
          4500,
        );
      }
    }
    return true;
  }

  function setDifficultyMode(mode) {
    if (!Object.hasOwn(DIFFICULTY_MODIFIERS, mode)) {
      return false;
    }

    gameState.difficultyMode = mode;
    gameState.activeHintLimit = DIFFICULTY_MODIFIERS[mode].hintLimit;
    saveGameData();
    return true;
  }

  function setAdaptiveDifficultyEnabled(enabled) {
    if (typeof enabled !== "boolean") {
      return false;
    }
    gameState.adaptiveDifficultyEnabled = enabled;
    saveGameData();
    window.reefHud?.update();
    return true;
  }

  function isHintConnectionEligible(
    rail,
    level,
    allowClosedGate = false,
    plannedDegrees = new Map(),
  ) {
    if (rail.baseBlocked || (rail.blocked && !allowClosedGate)) {
      return false;
    }

    const start = currentNodes.find((node) => node.id === rail.startNodeId);
    const end = currentNodes.find((node) => node.id === rail.endNodeId);
    if (!start || !end) {
      return false;
    }
    if (rail.active) {
      return true;
    }

    if (
      !rail.allowedChargeTypes.includes(start.chargeType) ||
      !rail.allowedChargeTypes.includes(end.chargeType) ||
      (level.completionRequirements.matchingChargeOnly &&
        start.chargeType !== end.chargeType &&
        start.type !== "filter" &&
        end.type !== "filter") ||
      (gameState.chargeReserve !== null &&
        gameState.chargeReserve < rail.chargeCost)
    ) {
      return false;
    }

    const connectionLimit =
      level.railConfiguration.maxConnectionsPerNode ?? Number.POSITIVE_INFINITY;
    const activeCount = (nodeId) =>
      currentRails.filter(
        (candidate) =>
          candidate.active &&
          (candidate.startNodeId === nodeId || candidate.endNodeId === nodeId),
      ).length;
    return (
      activeCount(start.id) + (plannedDegrees.get(start.id) || 0) <
        connectionLimit &&
      activeCount(end.id) + (plannedDegrees.get(end.id) || 0) <
        connectionLimit
    );
  }

  function findHintRoute(level, allowClosedGates = false) {
    const source = currentNodes.find((node) => node.type === "source");
    const target = currentNodes.find((node) => node.type === "target");
    if (!source || !target) {
      return null;
    }
    const requireRegulator = Boolean(level.completionRequirements.pressureRange);
    const queue = [
      {
        nodeId: source.id,
        rails: [],
        nodeIds: [source.id],
        visitedNodes: new Set([source.id]),
        plannedDegrees: new Map(),
        hasRegulator: source.type === "regulator",
      },
    ];

    for (let cursor = 0; cursor < queue.length; cursor += 1) {
      const current = queue[cursor];
      if (
        current.nodeId === target.id &&
        (!requireRegulator || current.hasRegulator)
      ) {
        return current;
      }

      for (const rail of currentRails) {
        if (
          !isHintConnectionEligible(
            rail,
            level,
            allowClosedGates,
            current.plannedDegrees,
          )
        ) {
          continue;
        }
        const nextId =
          rail.startNodeId === current.nodeId
            ? rail.endNodeId
            : rail.endNodeId === current.nodeId
              ? rail.startNodeId
              : null;
        if (!nextId || current.visitedNodes.has(nextId)) {
          continue;
        }

        const next = currentNodes.find((node) => node.id === nextId);
        const hasRegulator =
          current.hasRegulator || next.type === "regulator";
        const plannedDegrees = new Map(current.plannedDegrees);
        if (!rail.active) {
          plannedDegrees.set(
            rail.startNodeId,
            (plannedDegrees.get(rail.startNodeId) || 0) + 1,
          );
          plannedDegrees.set(
            rail.endNodeId,
            (plannedDegrees.get(rail.endNodeId) || 0) + 1,
          );
        }
        queue.push({
          nodeId: nextId,
          rails: [...current.rails, rail],
          nodeIds: [...current.nodeIds, nextId],
          visitedNodes: new Set([...current.visitedNodes, nextId]),
          plannedDegrees,
          hasRegulator,
        });
      }
    }
    return null;
  }

  function getContextualHint() {
    const level = getCurrentLevelConfiguration();
    const requirements = level.completionRequirements;
    if (gameState.invalidConnectionsThisLevel >= 3) {
      if (requirements.matchingChargeOnly) {
        return "Repeated mismatches indicate a charge issue. Match the source charge before choosing the next rail.";
      }
      if (requirements.pressureRange) {
        return "Repeated route errors are interrupting stabilisation. Restore the route first, then adjust pressure with the regulator.";
      }
      if (requirements.barriersMustBeOpen) {
        return "Repeated blocked connections may be timing-related. Wait for the displayed tide gates to open, then try the rail.";
      }
    }
    if (gameState.levelElapsedTime > 45) {
      const incompleteSideMission = CAMPAIGN_STORY[level.id - 1]?.sideMissions.find(
        (mission) =>
          !gameState.completedSideMissions.includes(mission.id),
      );
      if (incompleteSideMission) {
        return `Your optional objective is still available: ${incompleteSideMission.description}`;
      }
    }
    const route = findHintRoute(level);
    if (route) {
      const nextRail = route.rails.find(
        (rail) => !rail.active && !hintedRailIds.has(rail.id),
      );
      if (nextRail) {
        hintedRailIds.add(nextRail.id);
        return `Connect ${nextRail.startNodeId} to ${nextRail.endNodeId} next; that rail advances a valid route.`;
      }
      if (gameState.activeConnections < requirements.requiredConnections) {
        const routeNodes = new Set(route.nodeIds);
        const extraRail = currentRails.find(
          (rail) =>
            !hintedRailIds.has(rail.id) &&
            isHintConnectionEligible(rail, level) &&
            (routeNodes.has(rail.startNodeId) ||
              routeNodes.has(rail.endNodeId)),
        );
        if (extraRail) {
          hintedRailIds.add(extraRail.id);
          return `The source-to-target route is powered. Connect ${extraRail.startNodeId} to ${extraRail.endNodeId} to meet the connection requirement.`;
        }
        return `${requirements.requiredConnections - gameState.activeConnections} more valid connection(s) are needed before sterilization can advance.`;
      }
      if (requirements.pressureRange && !isPressureWithinRange(level)) {
        return `Keep ${route.nodeIds.find((nodeId) => currentNodes.find((node) => node.id === nodeId)?.type === "regulator")} powered and bring pressure into the safe range.`;
      }
      const closedBarrier = currentBarriers.find((barrier) => !barrier.open);
      if (requirements.barriersMustBeOpen && closedBarrier) {
        return `The route is ready. Wait for ${closedBarrier.id} to show OPEN before stabilization finishes.`;
      }
      return "The required route is ready; keep it active while sterilization advances.";
    }

    const gatedRoute = findHintRoute(level, true);
    const blockedRail = gatedRoute?.rails.find(
      (rail) => rail.blocked && !rail.baseBlocked && !rail.active,
    );
    if (blockedRail) {
      const gate = currentBarriers.find((barrier) =>
        barrier.railKeys.includes(
          [blockedRail.startNodeId, blockedRail.endNodeId].sort().join("|"),
        ),
      );
      return `Wait for ${gate?.id || "the tidal gate"} to open before connecting ${blockedRail.startNodeId} to ${blockedRail.endNodeId}.`;
    }

    if (
      requirements.minimumChargeReserve !== undefined &&
      (gameState.chargeReserve ?? 0) < requirements.minimumChargeReserve
    ) {
      return "Restore the required charge reserve by disconnecting a nonessential rail.";
    }
    if (requirements.pressureRange && !isPressureWithinRange(level)) {
      return `Bring pressure back into the safe range ${requirements.pressureRange[0].toFixed(2)}–${requirements.pressureRange[1].toFixed(2)} BAR.`;
    }
    return "No valid new rail is available right now. Check charge compatibility, reserve, and gate status before reconnecting.";
  }

  function requestHint() {
    if (
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning
    ) {
      return false;
    }

    const hintLimit = gameState.activeHintLimit;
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
    } else if (gameState.activeMode === "CAMPAIGN") {
      gameState.statistics.totalHintsUsed += 1;
      gameState.statistics.performanceByLevel[
        gameState.currentLevel
      ].totalHintsUsed += 1;
      saveGameData();
    } else if (gameState.activeMode === "COOP") {
      const playerId = gameState.cooperativeRun.currentPlayer;
      gameState.cooperativeRun.hintsUsed += 1;
      gameState.cooperativeRun.players[playerId - 1].hintsUsed += 1;
      gameState.cooperativeProgress.totals.hintsUsed += 1;
      gameState.cooperativeProgress.players[playerId].hintsUsed += 1;
      saveCooperativeProgress();
    }
    if (gameState.activeMode === "DAILY") {
      saveGameData();
    }
    window.reefHud?.notify(
      "hint-provided",
      `${gameState.activeMode === "COOP" ? `PLAYER ${gameState.cooperativeRun.currentPlayer} · ` : ""}HINT ${gameState.hintsUsedThisLevel}/${hintLimit}: ${hint}`,
      5600,
    );
    window.reefHud?.update();
    return true;
  }

  function getHintStatus() {
    const hintLimit = gameState.activeHintLimit;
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

  function recordCampaignFailure() {
    if (
      gameState.activeMode !== "CAMPAIGN" ||
      gameState.currentAttemptRecorded
    ) {
      return false;
    }

    const levelStats =
      gameState.statistics.performanceByLevel[gameState.currentLevel];
    const elapsed = Math.max(0, gameState.levelElapsedTime);
    gameState.statistics.failedAttempts += 1;
    gameState.statistics.totalPlaytime += elapsed;
    gameState.statistics.consecutiveSuccesses = 0;
    levelStats.failures += 1;
    levelStats.totalTimeSpent += elapsed;
    levelStats.consecutiveSuccesses = 0;
    levelStats.consecutiveFailures = Math.min(
      3,
      levelStats.consecutiveFailures + 1,
    );
    gameState.currentAttemptRecorded = true;
    if (levelStats.consecutiveFailures >= 2) {
      gameState.lastResultFeedback =
        "Each attempt refines the route. Adaptive assistance is ready between dives if enabled.";
    }
    saveGameData();
    return true;
  }

  function advanceCooperativeTurn() {
    const run = gameState.cooperativeRun;
    if (!run) {
      return;
    }

    run.currentPlayer = run.currentPlayer === 1 ? 2 : 1;
  }

  function recordCooperativeConnection() {
    const run = gameState.cooperativeRun;
    if (!run) {
      return;
    }

    const playerId = run.currentPlayer;
    run.players[playerId - 1].connections += 1;
    gameState.cooperativeProgress.players[playerId].connections += 1;
    gameState.cooperativeProgress.totals.successfulConnections += 1;
    advanceCooperativeTurn();
    saveCooperativeProgress();
  }

  function recordCooperativeMistake() {
    const run = gameState.cooperativeRun;
    if (!run) {
      return;
    }

    const playerId = run.currentPlayer;
    run.invalidConnections += 1;
    run.players[playerId - 1].invalidConnections += 1;
    gameState.cooperativeProgress.players[playerId].invalidConnections += 1;
    gameState.cooperativeProgress.totals.invalidConnections += 1;
    advanceCooperativeTurn();
    saveCooperativeProgress();
  }

  function classifyMistakeKey(key) {
    if (key.startsWith("charge-reserve")) return "reserve";
    if (key.startsWith("charge:")) return "charge";
    if (key.startsWith("barrier:")) return "gate";
    if (key.startsWith("connection-limit")) return "limit";
    return "rail";
  }

  function getContextualMistakeTip(mistakeType) {
    switch (mistakeType) {
      case "charge":
        return "Tip: Match node charge colors, or route through a Filter node to bridge different charges.";
      case "gate":
        return "Tip: Wait until tidal gate indicators turn teal OPEN before connecting that rail.";
      case "reserve":
        return "Tip: Disconnect an optional rail to recover charge reserve before connecting.";
      case "limit":
        return "Tip: This node reached its rail limit. Disconnect an unused rail first.";
      default:
        return "Tip: Only nodes joined by a visible dashed rail can connect.";
    }
  }

  function recordInvalidConnection(key, type, message) {
    const mistakeType = classifyMistakeKey(key);
    gameState.invalidConnectionsThisLevel += 1;
    if (mistakeStreakType === mistakeType) {
      mistakeStreakCount += 1;
    } else {
      mistakeStreakType = mistakeType;
      mistakeStreakCount = 1;
    }

    if (gameState.activeMode === "CAMPAIGN") {
      gameState.statistics.totalInvalidConnections += 1;
      gameState.statistics.totalMistakes += 1;
      gameState.statistics.mistakesByType[mistakeType] =
        (gameState.statistics.mistakesByType[mistakeType] || 0) + 1;
      gameState.statistics.performanceByLevel[
        gameState.currentLevel
      ].totalInvalidConnections += 1;
      saveGameData();
    } else if (gameState.activeMode === "COOP") {
      recordCooperativeMistake();
    }

    if (
      mistakeStreakCount >= 2 &&
      !shownContextualTips.has(`mistake:${mistakeType}`)
    ) {
      shownContextualTips.add(`mistake:${mistakeType}`);
      window.reefHud?.notify(
        "contextual-tip",
        getContextualMistakeTip(mistakeType),
        6000,
      );
    }

    const shouldNotify =
      invalidFeedbackCount === 0 ||
      key !== lastInvalidFeedbackKey ||
      invalidFeedbackCount - lastInvalidFeedbackAttempt >= 3 ||
      performance.now() - invalidFeedbackAt >= 2600;
    invalidFeedbackCount += 1;
    if (shouldNotify) {
      lastInvalidFeedbackKey = key;
      lastInvalidFeedbackAttempt = invalidFeedbackCount;
      invalidFeedbackAt = performance.now();
      window.reefHud?.notify(type, message);
    }
  }

  function recordCampaignCompletion(level, stars) {
    const elapsedTime = Math.max(0, gameState.levelElapsedTime);
    const performance = {
      stars,
      score: gameState.score,
      timeRemaining: Math.max(0, gameState.timer),
      elapsedTime,
      hintsUsed: gameState.hintsUsedThisLevel,
      difficultyMode: gameState.activeDifficultyMode,
    };
    const previous =
      gameState.statistics.bestPerformanceByLevel[level.id] || null;
    const levelStats = gameState.statistics.performanceByLevel[level.id];

    gameState.statistics.totalLevelsCompleted += 1;
    gameState.statistics.totalStarsEarned += stars;
    gameState.statistics.totalCompletionTime += elapsedTime;
    gameState.statistics.totalPlaytime += elapsedTime;
    gameState.statistics.consecutiveSuccesses += 1;
    levelStats.completions += 1;
    levelStats.totalCompletionTime += elapsedTime;
    levelStats.totalTimeSpent += elapsedTime;
    levelStats.consecutiveSuccesses += 1;
    levelStats.lowHintCompletions +=
      gameState.hintsUsedThisLevel <= 1 ? 1 : 0;
    levelStats.bestStars = Math.max(levelStats.bestStars, stars);
    levelStats.bestCompletionTime =
      levelStats.bestCompletionTime === null
        ? elapsedTime
        : Math.min(levelStats.bestCompletionTime, elapsedTime);
    gameState.statistics.totalLowHintCompletions +=
      gameState.hintsUsedThisLevel <= 1 ? 1 : 0;
    levelStats.consecutiveFailures = 0;
    gameState.currentAttemptRecorded = true;
    const performanceDifference = previous
      ? [
          performance.stars - previous.stars,
          performance.score - previous.score,
          previous.hintsUsed - performance.hintsUsed,
          performance.timeRemaining - previous.timeRemaining,
          previous.elapsedTime - performance.elapsedTime,
        ].find((difference) => difference !== 0) || 0
      : 1;
    if (performanceDifference > 0) {
      gameState.statistics.bestPerformanceByLevel[level.id] = performance;
    }
    gameState.lastResultFeedback = buildResultFeedback(
      level,
      previous,
      performance,
    );
  }

  function buildResultFeedback(level, previous, current) {
    const parts = [];
    if (previous) {
      if (current.stars > previous.stars) {
        parts.push(
          `Rating improved from ${previous.stars} to ${current.stars} stars!`,
        );
      } else if (current.score > previous.score) {
        parts.push(
          `New personal best on ${level.name} (+${current.score - previous.score} pts)!`,
        );
      } else {
        parts.push(
          `Sector replayed. Personal best (${previous.score} pts · ${previous.stars}★) preserved.`,
        );
      }
    } else {
      parts.push(`${level.name} restored on your first recorded clear.`);
    }

    const remainingDiscoveries =
      DISCOVERY_IDS.size - gameState.discoveredObjects.length;
    if (
      remainingDiscoveries === 1 &&
      !gameState.achievements.includes("reef-archivist")
    ) {
      parts.push("1 discovery away from Reef Archivist.");
    }
    return parts.join(" ");
  }

  function getPerformanceSummary() {
    const statistics = gameState.statistics;
    return {
      totalPlaytime: statistics.totalPlaytime,
      totalRetries: statistics.totalRetries || Math.max(
        0,
        statistics.totalAttempts - statistics.totalLevelsCompleted,
      ),
      averageCompletionTime:
        statistics.totalLevelsCompleted > 0
          ? statistics.totalCompletionTime / statistics.totalLevelsCompleted
          : 0,
      successRate:
        statistics.totalAttempts > 0
          ? (statistics.totalLevelsCompleted / statistics.totalAttempts) * 100
          : 0,
      failedAttempts: statistics.failedAttempts,
      hintEfficiency:
        statistics.totalLevelsCompleted > 0
          ? (statistics.totalLowHintCompletions /
              statistics.totalLevelsCompleted) *
            100
          : 0,
      totalChallengesCompleted: statistics.totalChallengesCompleted,
    };
  }

  function getLevelPerformance(levelId) {
    return gameState.statistics.performanceByLevel[levelId] || null;
  }

  function evaluateDailyChallenge(level) {
    const challenge = gameState.dailyChallenge;
    const requirements = level.completionRequirements;
    switch (challenge.challengeId) {
      case "clean-routing":
        return gameState.invalidConnectionsThisLevel === 0;
      case "no-hints":
        return gameState.hintsUsedThisLevel === 0;
      case "efficient-routing":
        return gameState.activeConnections === requirements.requiredConnections;
      case "swift-stabilization":
        return (
          gameState.levelElapsedTime <=
          (level.timerEnabled ? level.timeLimit * 0.85 : 90)
        );
      case "charge-conservation": {
        const minimumReserve =
          requirements.minimumChargeReserve ?? 0;
        const targetReserve = Math.max(
          minimumReserve,
          (gameState.maxChargeReserve || 0) -
            requirements.requiredConnections,
        );
        return (
          gameState.chargeReserve !== null &&
          gameState.chargeReserve >= targetReserve
        );
      }
      default:
        return false;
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
    gameState.selectedGameMode = "CAMPAIGN";
    gameState.cooperativeRun = null;
    gameState.activeDifficultyMode = gameState.difficultyMode;
    gameState.activeAdaptiveTier = 0;
    gameState.activeAdaptiveTimerPercent = 0;
    gameState.activeAdaptiveHintBonus = 0;
    gameState.activeHintLimit =
      DIFFICULTY_MODIFIERS[gameState.difficultyMode].hintLimit;
    gameState.activeChallenge = null;
    gameState.activeChallengeResult = null;
    gameState.activePuzzleVariant = "STANDARD";
    gameState.currentAttemptRecorded = false;
    gameState.unlockedLevels = [firstLevel.id];
    gameState.completedLevels = [];
    gameState.discoveredObjects = [];
    gameState.discoveredClues = [];
    gameState.completedSideMissions = [];
    pendingStoryLevelId = null;
    pendingStoryMode = "CAMPAIGN";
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
    gameState.invalidConnectionsThisLevel = 0;
    gameState.comboCount = 0;
    gameState.earnedStars = 0;
    pendingStartNodeId = null;
    invalidNodeIds.clear();
    invalidHighlightTime = 0;
    hoveredNodeId = null;
    invalidFeedbackCount = 0;
    lastInvalidFeedbackKey = "";
    lastInvalidFeedbackAttempt = 0;
    invalidFeedbackAt = 0;
    nearCompletionNotified = false;
    hintedRailIds = new Set();
    environmentPulse = 0;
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

  function completeCooperativeLevel(level, stars, finalLevelId) {
    const progress = gameState.cooperativeProgress;
    const run = gameState.cooperativeRun;
    const mission = getCooperativeMission(level.id);
    const challenge = getCooperativeChallenge(level.id);
    const missionCompleted = isCooperativeMissionComplete(
      level,
      mission,
      run,
    );
    const challengeCompleted = isCooperativeChallengeComplete(
      level,
      challenge,
      run,
    );
    let missionRewardAwarded = false;
    let challengeRewardAwarded = false;

    if (
      missionCompleted &&
      !progress.completedMissions.includes(mission.id)
    ) {
      progress.completedMissions.push(mission.id);
      gameState.score += mission.reward;
      missionRewardAwarded = true;
      awardCooperativeAchievement("coop-teamwork");
    }
    if (
      challengeCompleted &&
      !progress.completedChallenges.includes(challenge.id)
    ) {
      progress.completedChallenges.push(challenge.id);
      gameState.score += challenge.reward;
      challengeRewardAwarded = true;
    }

    if (
      hasBothPlayersContributed(run) &&
      run.invalidConnections === 0
    ) {
      awardCooperativeAchievement("coop-perfect-cooperation");
    }
    if (!progress.completedLevels.includes(level.id)) {
      progress.completedLevels.push(level.id);
      progress.completedLevels.sort((left, right) => left - right);
    }
    progress.unlockedLevels = LEVEL_CONFIGS
      .filter(
        (candidate) =>
          candidate.id <= progress.completedLevels.length + 1,
      )
      .map((candidate) => candidate.id);
    progress.teamScore += gameState.score;
    progress.bestScore = Math.max(progress.bestScore, gameState.score);
    progress.bestStarsByLevel[level.id] = Math.max(
      progress.bestStarsByLevel[level.id] || 0,
      stars,
    );

    const isFinal = level.id === finalLevelId;
    if (
      isFinal &&
      progress.completedLevels.length === LEVEL_CONFIGS.length
    ) {
      awardCooperativeAchievement("coop-completion");
    }

    run.result = {
      mission: {
        id: mission.id,
        title: mission.title,
        completed: missionCompleted,
        rewardAwarded: missionRewardAwarded,
        reward: missionCompleted ? mission.reward : 0,
      },
      challenge: {
        id: challenge.id,
        title: challenge.title,
        completed: challengeCompleted,
        rewardAwarded: challengeRewardAwarded,
        reward: challengeCompleted ? challenge.reward : 0,
      },
      players: run.players.map((player) => ({ ...player })),
      invalidConnections: run.invalidConnections,
    };

    gameState.isRunning = false;
    gameState.isPaused = false;
    gameState.isVictory = isFinal;
    gameState.networkStatus = isFinal
      ? "TEAM REEF RESTORED"
      : "TEAM SECTOR COMPLETE";
    gameState.currentScreen = isFinal
      ? SCREEN_STATES.FINAL_VICTORY
      : SCREEN_STATES.LEVEL_COMPLETE;
    triggerEnvironmentalEvent(
      isFinal ? "final-victory-bloom" : "objective-energy-pulse",
      {
        x: WIDTH / 2,
        y: HEIGHT / 2,
        color: isFinal ? "#e2b8ff" : getEnvironmentTheme().coral,
        duration: isFinal ? 3.8 : 2.2,
        intensity: isFinal ? 1 : 0.85,
      },
    );
    if (isFinal) {
      triggerSchoolOfFish(true);
      playAudioCue("victory");
    }
    saveCooperativeProgress();
    window.reefHud?.notify(
      "team-result",
      missionCompleted
        ? `Team mission complete${missionRewardAwarded ? ` · +${mission.reward} points` : " · already recorded"}.`
        : "Sector restored; the optional team mission needs both players to contribute.",
      4800,
    );
    window.reefHud?.notify(
      "team-result",
      challengeCompleted
        ? `Team challenge complete${challengeRewardAwarded ? ` · +${challenge.reward} points` : " · already recorded"}.`
        : `Team challenge not met: ${challenge.title}. Retry to try again.`,
      4800,
    );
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
    environmentPulse = 1;
    triggerEnvironmentalEvent(
      isFinalCampaignCompletion
        ? "final-victory-bloom"
        : "objective-energy-pulse",
      {
        x: target?.x ?? WIDTH / 2,
        y: target?.y ?? HEIGHT / 2,
        color: isFinalCampaignCompletion ? theme.coralAccent : theme.activeRail,
        duration: isFinalCampaignCompletion ? 4.2 : 2.4,
        intensity: isFinalCampaignCompletion ? 1 : 0.9,
      },
    );
    if (isFinalCampaignCompletion) {
      triggerSchoolOfFish(true);
    }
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
      const challengeCompleted = evaluateDailyChallenge(level);
      const challengeResult = {
        id: gameState.dailyChallenge.challengeId,
        title: gameState.dailyChallenge.challengeTitle,
        completed: challengeCompleted,
        rewardAwarded: false,
        reward: challengeCompleted
          ? gameState.dailyChallenge.challengeReward
          : 0,
      };
      if (challengeCompleted) {
        gameState.dailyChallenge.challengeCompleted = true;
        if (!gameState.dailyChallenge.challengeRewardClaimed) {
          gameState.dailyChallenge.challengeRewardClaimed = true;
          gameState.statistics.totalChallengesCompleted += 1;
          gameState.score += challengeResult.reward;
          challengeResult.rewardAwarded = true;
        }
      }
      gameState.activeChallengeResult = challengeResult;
      completeDailyChallenge(gameState.earnedStars);
      return true;
    }

    if (gameState.activeMode === "COOP") {
      return completeCooperativeLevel(
        level,
        gameState.earnedStars,
        finalLevelId,
      );
    }

    if (gameState.activeMode === "PRACTICE") {
      gameState.isRunning = false;
      gameState.isPaused = false;
      gameState.isVictory = false;
      gameState.networkStatus = "PRACTICE COMPLETE";
      gameState.currentScreen = SCREEN_STATES.LEVEL_COMPLETE;
      return true;
    }

    const missionRewards = completeSideMissions(level);
    if (missionRewards.rewardTotal > 0) {
      window.reefHud?.notify(
        "mission-reward",
        `Optional mission complete: ${missionRewards.completedTitles.join(", ")} (+${missionRewards.rewardTotal} score).`,
        4600,
      );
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
    if (
      gameState.activeMode === "CAMPAIGN" &&
      [SCREEN_STATES.PLAYING, SCREEN_STATES.PAUSED].includes(
        gameState.currentScreen,
      )
    ) {
      recordCampaignFailure();
    }
    showScreen(SCREEN_STATES.MAIN_MENU);
    gameState.activeMode = "CAMPAIGN";
    gameState.selectedGameMode = "CAMPAIGN";
    gameState.cooperativeRun = null;
    gameState.selectedNode = null;
    gameState.gameOver = false;
    gameState.isVictory = false;
  }

  function showScreen(screen) {
    const navigableScreens = [
      SCREEN_STATES.MAIN_MENU,
      SCREEN_STATES.LEVEL_SELECT,
      SCREEN_STATES.GAME_MODE_SELECT,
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
    if (screen === SCREEN_STATES.MAIN_MENU) {
      gameState.selectedGameMode = "CAMPAIGN";
      gameState.cooperativeRun = null;
      pendingStoryLevelId = null;
      pendingStoryMode = "CAMPAIGN";
    }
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
      environmentPulse = Math.max(0, environmentPulse - frameTime * 1.8);
      updateEnvironmentalSystems(frameTime, movementDelta);
    }

    const gameplayActive =
      gameState.currentScreen === SCREEN_STATES.PLAYING && gameState.isRunning;
    let poweredPath = [];
    if (gameplayActive) {
      const level = LEVEL_CONFIGS[gameState.currentLevel - 1];
      gameState.levelElapsedTime += frameTime;
      if (gameState.activeMode === "CAMPAIGN") {
        gameState.statistics.totalPlaytime += frameTime;
        playtimeSaveAccumulator += frameTime;
        if (playtimeSaveAccumulator >= 5) {
          playtimeSaveAccumulator = 0;
          saveGameData();
        }
      }
      if (
        gameState.levelElapsedTime > 45 &&
        !longDiveHintOffered &&
        gameState.hintsUsedThisLevel < gameState.activeHintLimit &&
        gameState.activeMode !== "PRACTICE"
      ) {
        longDiveHintOffered = true;
        window.reefHud?.notify(
          "hint-provided",
          "This dive is taking longer than usual. An optional contextual hint is available.",
          5200,
        );
      }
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
      if (
        !slowProgressTipShown &&
        gameState.sterilizationProgress === 0 &&
        gameState.levelElapsedTime >=
          (level.timerEnabled ? gameState.initialTimer * 0.65 : 55)
      ) {
        slowProgressTipShown = true;
        window.reefHud?.notify(
          "contextual-tip",
          "Taking a moment? Press H or click HINT for the next valid rail.",
          5200,
        );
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

    const milestone = Math.floor(gameState.sterilizationProgress / 25) * 25;
    if (milestone >= 50 && milestone > lastSterilizationMilestone) {
      lastSterilizationMilestone = milestone;
      const targetNode = currentNodes.find((node) => node.type === "target");
      triggerEnvironmentalEvent("objective-energy-pulse", {
        x: targetNode?.x ?? WIDTH / 2,
        y: targetNode?.y ?? HEIGHT / 2,
        color: getEnvironmentTheme().activeRail,
        duration: 1.6,
        intensity: 0.72,
      });
    }

    if (
      gameState.sterilizationProgress >= 75 &&
      !nearCompletionNotified
    ) {
      nearCompletionNotified = true;
      window.reefHud?.notify(
        "near-completion",
        "Network nearly stable. Keep the route powered through final sterilization.",
      );
    }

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
      recordCampaignFailure();
      saveGameData();
    } else if (gameState.activeMode === "DAILY") {
      gameState.dailyChallenge.failures =
        (gameState.dailyChallenge.failures || 0) + 1;
      saveGameData();
    } else if (gameState.activeMode === "COOP") {
      saveCooperativeProgress();
    }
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
    const allOpen =
      currentBarriers.length > 0 &&
      currentBarriers.every((barrier) => barrier.open);
    if (allOpen && !lastTidalGatesOpen && gameState.isRunning) {
      triggerEnvironmentalEvent("gentle-current-surge", {
        x: WIDTH / 2,
        y: HEIGHT / 2,
        color: getEnvironmentTheme().current,
        duration: 2.0,
        intensity: 0.75,
      });
    }
    lastTidalGatesOpen = allOpen;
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
      recordInvalidConnection(
        rail ? `active-rail:${rail.id}` : "unlinked-nodes",
        "invalid-movement",
        rail
          ? "That rail is already connected."
          : "Those nodes are not joined by a rail.",
      );
      return false;
    }

    if (rail.blocked) {
      resetConnectionCombo();
      recordInvalidConnection(
        `barrier:${rail.id}`,
        "barrier-warning",
        "Tidal gate closed. Wait for its OPEN indicator before connecting.",
      );
      playAudioCue("invalid");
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
      recordInvalidConnection(
        `charge:${startNode.chargeType}:${endNode.chargeType}`,
        "charge-conflict",
        `Charge conflict: ${startNode.chargeType} cannot connect to ${endNode.chargeType}.`,
      );
      playAudioCue("invalid");
      invalidNodeIds = new Set([startNodeId, endNodeId]);
      invalidHighlightTime = 0.9;
      return false;
    }

    if (
      gameState.chargeReserve !== null &&
      gameState.chargeReserve < rail.chargeCost
    ) {
      resetConnectionCombo();
      recordInvalidConnection(
        "charge-reserve",
        "charge-conflict",
        "Not enough charge reserve for this rail. Disconnect an optional rail or choose another route.",
      );
      playAudioCue("invalid");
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
      recordInvalidConnection(
        "connection-limit",
        "invalid-movement",
        "Connection limit reached. Disconnect another rail before continuing.",
      );
      playAudioCue("invalid");
      return false;
    }

    rail.active = true;
    rail.energyFlow = !rail.blocked;
    rail.activationEffect = 0.9;
    environmentPulse = 1;
    playAudioCue("connect");
    const connectionPoint = getRailPoint(rail, 0.5, railPointScratch);
    triggerEnvironmentalEvent("reef-light-reaction", {
      x: connectionPoint.x,
      y: connectionPoint.y,
      color: getEnvironmentTheme().activeRail,
      duration: 1.4,
      intensity: 0.7,
    });
    nudgeReefFish(connectionPoint.x, connectionPoint.y);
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
    } else if (gameState.activeMode === "COOP") {
      const connectedBy = gameState.cooperativeRun.currentPlayer;
      recordCooperativeConnection();
      window.reefHud?.notify(
        "connection-success",
        `PLAYER ${connectedBy} connected ${startNodeId} → ${endNodeId}. PLAYER ${gameState.cooperativeRun.currentPlayer}'S TURN.`,
      );
    } else {
      window.reefHud?.notify(
        "connection-success",
        `Connection established: ${startNodeId} → ${endNodeId}.`,
      );
    }
    if (comboBonus > 0) {
      window.reefHud?.notify(
        "connection-combo",
        `${gameState.comboCount}× CURRENT COMBO · +${comboBonus} points.`,
      );
    }
    if (gameState.activeMode === "CAMPAIGN" || gameState.activeMode === "DAILY") {
      saveGameData();
    }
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
    recordInvalidConnection(
      `selection:${startNodeId}:${endNodeId}`,
      "invalid-movement",
      message,
    );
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

  function getCooperativeInput(key) {
    const normalizedKey = key.toLowerCase();
    const playerOneKeys = [
      "arrowleft",
      "arrowright",
      "arrowup",
      "arrowdown",
      "enter",
      " ",
      "h",
      "e",
    ];
    if (playerOneKeys.includes(normalizedKey)) {
      return {
        player: 1,
        action:
          normalizedKey === "h"
            ? "hint"
            : normalizedKey === "e"
              ? "discovery"
              : ["enter", " "].includes(normalizedKey)
                ? "select"
                : "move",
        direction: key,
      };
    }

    const playerTwoDirections = {
      w: "ArrowUp",
      a: "ArrowLeft",
      s: "ArrowDown",
      d: "ArrowRight",
    };
    if (Object.hasOwn(playerTwoDirections, normalizedKey)) {
      return {
        player: 2,
        action: "move",
        direction: playerTwoDirections[normalizedKey],
      };
    }
    if (normalizedKey === "f") {
      return { player: 2, action: "select", direction: "Enter" };
    }
    if (normalizedKey === "q") {
      return { player: 2, action: "hint" };
    }
    if (normalizedKey === "r") {
      return { player: 2, action: "discovery" };
    }
    return null;
  }

  function handleCanvasKeydown(event) {
    if (gameState.currentScreen !== SCREEN_STATES.PLAYING || !gameState.isRunning) {
      return;
    }

    let actionKey = event.key;
    if (gameState.activeMode === "COOP") {
      const input = getCooperativeInput(event.key);
      if (!input) {
        return;
      }
      event.preventDefault();
      if (input.player !== gameState.cooperativeRun.currentPlayer) {
        window.reefHud?.notify(
          "team-turn",
          `PLAYER ${gameState.cooperativeRun.currentPlayer}'S TURN · Use that player's controls.`,
        );
        return;
      }
      if (input.action === "hint") {
        requestHint();
        return;
      }
      if (input.action === "discovery") {
        if (collectCurrentDiscovery()) {
          announceKeyboardStatus("Shared discovery logged in the reef journal.");
        } else if (collectEnvironmentalClue()) {
          announceKeyboardStatus("Reef feature logged in the field journal.");
        }
        return;
      }
      actionKey = input.action === "move" ? input.direction : "Enter";
    } else if (event.key === "e" || event.key === "E") {
      if (collectCurrentDiscovery()) {
        event.preventDefault();
        announceKeyboardStatus("Discovery logged in the reef journal.");
      } else if (collectEnvironmentalClue()) {
        event.preventDefault();
        announceKeyboardStatus("Reef feature logged in the field journal.");
      }
      return;
    } else if (event.key === "h" || event.key === "H") {
      event.preventDefault();
      requestHint();
      return;
    }
    if (
      ![
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Enter",
        " ",
      ].includes(actionKey)
    ) {
      return;
    }

    if (gameState.activeMode !== "COOP") {
      event.preventDefault();
    }
    const focusedNode =
      currentNodes.find((node) => node.id === keyboardFocusNodeId) ||
      currentNodes.find((node) => node.id === pendingStartNodeId) ||
      currentNodes.find((node) => node.type === "source") ||
      currentNodes[0];
    if (!focusedNode) {
      return;
    }

    if (actionKey === "Enter" || actionKey === " ") {
      selectNodeAtPosition(focusedNode.x, focusedNode.y);
      announceKeyboardStatus(
        pendingStartNodeId === focusedNode.id
          ? `${focusedNode.id} selected. Choose a destination node.`
          : `Node ${focusedNode.id} selected. ${gameState.networkStatus}.`,
      );
      return;
    }

    const nextNode = getDirectionalNode(focusedNode, actionKey);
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

  function isDiscoveryAtPosition(position) {
    const story = CAMPAIGN_STORY[gameState.currentLevel - 1];
    const discoveries =
      gameState.activeMode === "COOP"
        ? gameState.cooperativeProgress.discoveredObjects
        : gameState.discoveredObjects;
    if (
      !["CAMPAIGN", "COOP"].includes(gameState.activeMode) ||
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning ||
      !story ||
      discoveries.includes(story.discovery.id)
    ) {
      return false;
    }

    return (
      Math.hypot(
        position.x - DISCOVERY_HOTSPOT.x,
        position.y - DISCOVERY_HOTSPOT.y,
      ) <= DISCOVERY_HOTSPOT.radius
    );
  }

  function isEnvironmentalObjectAtPosition(position) {
    const clue = CAMPAIGN_STORY[gameState.currentLevel - 1]?.environmentalObject;
    if (
      !["CAMPAIGN", "COOP"].includes(gameState.activeMode) ||
      gameState.currentScreen !== SCREEN_STATES.PLAYING ||
      !gameState.isRunning ||
      !clue ||
      isEnvironmentalClueCollected(clue.id)
    ) {
      return false;
    }

    return (
      Math.hypot(position.x - clue.x, position.y - clue.y) <= clue.radius
    );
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
    if (!node && isDiscoveryAtPosition(position)) {
      collectCurrentDiscovery();
      event.preventDefault();
      return;
    }
    if (!node && isEnvironmentalObjectAtPosition(position)) {
      collectEnvironmentalClue();
      event.preventDefault();
      return;
    }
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
    const discoveryHovered = position && isDiscoveryAtPosition(position);
    const clueHovered = position && isEnvironmentalObjectAtPosition(position);
    hoveredNodeId = node ? node.id : null;
    hoveredEnvironmentalId = discoveryHovered
      ? "discovery"
      : clueHovered
        ? "clue"
        : null;
    canvas.style.cursor =
      node || discoveryHovered || clueHovered ? "pointer" : "default";
  }

  function clearNodeHover() {
    hoveredEnvironmentalId = null;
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
    const vitality = getReefVitality();
    drawOceanBackground();
    drawLightRays(theme, vitality);
    drawLevelAtmosphere(theme, vitality);
    drawDeepOrganisms(theme, vitality);
    drawSeaPlants(theme, vitality);
    drawCoralFormations(theme, vitality);
    drawReefFish(theme, vitality);
    drawParticles(theme);
    drawBubbles(theme);
    drawDiscoveryObject();
    drawEnvironmentalClueObject();
    if (
      gameState.currentScreen === SCREEN_STATES.PLAYING ||
      gameState.currentScreen === SCREEN_STATES.PAUSED
    ) {
      drawRails();
      drawTidalBarriers();
      drawEnergyNodes();
    }
    drawEnvironmentalEvent(theme);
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

  function drawDiscoveryObject() {
    const story = CAMPAIGN_STORY[gameState.currentLevel - 1];
    const discoveries =
      gameState.activeMode === "COOP"
        ? gameState.cooperativeProgress.discoveredObjects
        : gameState.discoveredObjects;
    if (
      !["CAMPAIGN", "COOP"].includes(gameState.activeMode) ||
      ![SCREEN_STATES.PLAYING, SCREEN_STATES.PAUSED].includes(
        gameState.currentScreen,
      ) ||
      !story ||
      discoveries.includes(story.discovery.id)
    ) {
      return;
    }

    const hovered = hoveredEnvironmentalId === "discovery";
    const motion = reducedMotionPreference?.matches
      ? 0
      : Math.sin(visualTime * 2.4) * 2.5;
    const { x, y } = DISCOVERY_HOTSPOT;
    context.save();
    context.globalAlpha = hovered ? 0.98 : 0.82;
    context.shadowColor = story.discovery.color;
    context.shadowBlur = hovered ? 22 : 16;
    context.strokeStyle = story.discovery.color;
    context.lineWidth = hovered ? 2 : 1.5;
    context.beginPath();
    context.arc(x, y, 16 + motion + (hovered ? 2 : 0), 0, Math.PI * 2);
    context.stroke();
    context.fillStyle = "rgba(3, 25, 46, 0.88)";
    context.beginPath();
    context.arc(x, y, 11, 0, Math.PI * 2);
    context.fill();
    drawUnderwaterRelicShape(story.discovery.id, x, y, story.discovery.color);
    context.shadowBlur = 0;
    context.fillStyle = "#d7fbff";
    context.font = "700 8px Arial, Helvetica, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(
      hovered
        ? story.discovery.title.toUpperCase()
        : gameState.activeMode === "COOP"
          ? "DISCOVER · E / R"
          : "DISCOVER · E",
      x,
      y + 28,
    );
    context.restore();
  }

  function drawUnderwaterRelicShape(id, x, y, color) {
    context.save();
    context.translate(x, y);
    context.strokeStyle = "#f2ffff";
    context.fillStyle = color;
    context.lineWidth = 1.4;
    if (id === "echo-shell" || id === "nursery-coral") {
      context.beginPath();
      context.arc(0, 1, 6, Math.PI * 0.9, Math.PI * 2.1);
      context.lineTo(0, 6);
      context.closePath();
      context.fill();
      context.stroke();
    } else if (id === "current-prism" || id === "shelf-crystal") {
      context.beginPath();
      context.moveTo(0, -7);
      context.lineTo(5.5, 0);
      context.lineTo(0, 7);
      context.lineTo(-5.5, 0);
      context.closePath();
      context.fill();
      context.stroke();
    } else if (id === "pressure-tablet" || id === "trench-marker") {
      context.fillRect(-5, -6, 10, 12);
      context.strokeRect(-5, -6, 10, 12);
      context.beginPath();
      context.moveTo(-3, -2);
      context.lineTo(3, -2);
      context.moveTo(-3, 2);
      context.lineTo(3, 2);
      context.stroke();
    } else if (id === "tide-compass" || id === "tidal-fragment") {
      context.beginPath();
      context.arc(0, 0, 5.5, 0, Math.PI * 2);
      context.stroke();
      context.beginPath();
      context.moveTo(0, -6);
      context.lineTo(2, 0);
      context.lineTo(0, 6);
      context.lineTo(-2, 0);
      context.closePath();
      context.fill();
    } else {
      context.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const angle = (i * Math.PI) / 4 - Math.PI / 2;
        const radius = i % 2 === 0 ? 7 : 3;
        const px = Math.cos(angle) * radius;
        const py = Math.sin(angle) * radius;
        if (i === 0) {
          context.moveTo(px, py);
        } else {
          context.lineTo(px, py);
        }
      }
      context.closePath();
      context.fill();
      context.stroke();
    }
    context.restore();
  }

  function drawEnvironmentalClueObject() {
    const clue = CAMPAIGN_STORY[gameState.currentLevel - 1]?.environmentalObject;
    if (
      !["CAMPAIGN", "COOP"].includes(gameState.activeMode) ||
      ![SCREEN_STATES.PLAYING, SCREEN_STATES.PAUSED].includes(
        gameState.currentScreen,
      ) ||
      !clue
    ) {
      return;
    }

    const collected = isEnvironmentalClueCollected(clue.id);
    const hovered = !collected && hoveredEnvironmentalId === "clue";
    const shimmer = reducedMotionPreference?.matches
      ? 0
      : Math.sin(visualTime * 1.9 + 1.2) * 1.8;
    context.save();
    context.globalAlpha = collected ? 0.36 : hovered ? 0.96 : 0.74;
    context.shadowColor = clue.color;
    context.shadowBlur = collected ? 8 : hovered ? 20 : 14;
    context.strokeStyle = clue.color;
    context.lineWidth = hovered ? 2 : 1.3;
    context.beginPath();
    context.arc(
      clue.x,
      clue.y,
      (collected ? 11 : 13 + shimmer) + (hovered ? 2 : 0),
      0,
      Math.PI * 2,
    );
    context.stroke();
    context.fillStyle = "rgba(4, 24, 44, 0.86)";
    context.beginPath();
    context.arc(clue.x, clue.y, 9.5, 0, Math.PI * 2);
    context.fill();
    drawUnderwaterRelicShape(clue.id, clue.x, clue.y, clue.color);
    if (!collected) {
      context.shadowBlur = 0;
      context.fillStyle = "#c9f8ff";
      context.font = "700 7.5px Arial, Helvetica, sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(
        hovered ? clue.title.toUpperCase() : "INSPECT REEF",
        clue.x,
        clue.y + 23,
      );
    }
    context.restore();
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

  function getReefVitality() {
    if (
      [
        SCREEN_STATES.LEVEL_COMPLETE,
        SCREEN_STATES.DAILY_COMPLETE,
        SCREEN_STATES.FINAL_VICTORY,
      ].includes(gameState.currentScreen)
    ) {
      return 1;
    }
    if (
      ![SCREEN_STATES.PLAYING, SCREEN_STATES.PAUSED].includes(
        gameState.currentScreen,
      )
    ) {
      return 0.25 + (gameState.completedLevels.length / LEVEL_CONFIGS.length) * 0.45;
    }
    const level = getCurrentLevelConfiguration();
    const required = Math.max(
      1,
      level?.completionRequirements?.requiredConnections || 2,
    );
    const railRatio = Math.min(1, gameState.activeConnections / required);
    const sterilizationRatio = Math.min(
      1,
      Math.max(0, gameState.sterilizationProgress) / 100,
    );
    return Math.min(1, railRatio * 0.45 + sterilizationRatio * 0.55);
  }

  function createReefFishPool() {
    return Array.from({ length: FISH_POOL_SIZE }, (_, index) => {
      const direction = index % 2 === 0 ? 1 : -1;
      return {
        x: Math.random() * WIDTH,
        baseY: 165 + (index / FISH_POOL_SIZE) * 395,
        y: 165 + (index / FISH_POOL_SIZE) * 395,
        speed: 18 + (index % 4) * 7,
        direction,
        size: 5.5 + (index % 3) * 1.8,
        phase: index * 1.15,
        colorIndex: index,
        dartBoost: 0,
        schoolOffsetY: ((index % 5) - 2) * 18,
        schoolOffsetX: (index % 4) * 28,
      };
    });
  }

  function createDeepOrganismPool() {
    return Array.from({ length: ORGANISM_POOL_SIZE }, (_, index) => ({
      x:
        index % 2 === 0
          ? 60 + Math.random() * 210
          : WIDTH - 270 + Math.random() * 210,
      y: 150 + Math.random() * 440,
      radius: 4 + (index % 3) * 2.2,
      speed: 6 + (index % 4) * 2.8,
      phase: index * 0.9,
      alpha: 0.24 + (index % 3) * 0.08,
    }));
  }

  function triggerEnvironmentalEvent(type, options = {}) {
    environmentalEvent = {
      type,
      x: options.x ?? WIDTH / 2,
      y: options.y ?? HEIGHT / 2,
      color: options.color ?? getEnvironmentTheme().current,
      duration: Math.max(0.6, options.duration ?? 2.0),
      elapsed: 0,
      intensity: Math.min(1, Math.max(0.2, options.intensity ?? 0.75)),
    };
  }

  function triggerSchoolOfFish(celebratory = false) {
    if (reducedMotionPreference?.matches) {
      return;
    }
    const direction = Math.random() >= 0.5 ? 1 : -1;
    schoolEvent = {
      active: true,
      direction,
      x: direction > 0 ? -130 : WIDTH + 130,
      y: celebratory ? 260 : 195 + Math.random() * 280,
      speed: celebratory ? 145 : 95,
      celebratory,
    };
  }

  function nudgeReefFish(originX, originY) {
    if (reducedMotionPreference?.matches) {
      return;
    }
    for (const fish of reefFish) {
      const distance = Math.hypot(fish.x - originX, fish.y - originY);
      if (distance < 320) {
        fish.dartBoost = Math.max(fish.dartBoost, 1.35);
      }
    }
  }

  function updateEnvironmentalSystems(frameTime, movementDelta) {
    if (environmentalEvent) {
      environmentalEvent.elapsed += frameTime;
      if (environmentalEvent.elapsed >= environmentalEvent.duration) {
        environmentalEvent = null;
      }
    }

    const theme = getEnvironmentTheme();
    const fishCount = Math.min(theme.fishCount || 0, reefFish.length);
    for (let index = 0; index < fishCount; index += 1) {
      const fish = reefFish[index];
      fish.dartBoost = Math.max(0, fish.dartBoost - frameTime * 1.4);
      const speedScale =
        (1 + fish.dartBoost * 1.2) * (0.75 + (theme.currentSpeed || 1) * 0.28);
      fish.x += fish.direction * fish.speed * speedScale * movementDelta;
      fish.y =
        fish.baseY +
        Math.sin(visualTime * 1.4 + fish.phase) * 12;
      if (fish.direction > 0 && fish.x > WIDTH + 48) {
        fish.x = -48;
      } else if (fish.direction < 0 && fish.x < -48) {
        fish.x = WIDTH + 48;
      }
    }

    const organismCount = Math.min(
      theme.organismCount || 0,
      deepOrganisms.length,
    );
    for (let index = 0; index < organismCount; index += 1) {
      const organism = deepOrganisms[index];
      organism.y -= organism.speed * movementDelta;
      organism.x +=
        Math.sin(visualTime * 0.9 + organism.phase) * 9 * movementDelta;
      if (organism.y < 95) {
        organism.y = HEIGHT - 50;
      }
    }

    if (
      gameState.currentScreen === SCREEN_STATES.PLAYING &&
      gameState.isRunning &&
      !reducedMotionPreference?.matches
    ) {
      schoolEventCooldown -= frameTime;
      if (schoolEventCooldown <= 0 && !schoolEvent) {
        triggerSchoolOfFish(false);
        schoolEventCooldown = 22 + Math.random() * 12;
      }
    }

    if (schoolEvent?.active) {
      schoolEvent.x +=
        schoolEvent.direction * schoolEvent.speed * movementDelta;
      if (
        (schoolEvent.direction > 0 && schoolEvent.x > WIDTH + 190) ||
        (schoolEvent.direction < 0 && schoolEvent.x < -190)
      ) {
        schoolEvent = null;
      }
    }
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
      deepGlow.addColorStop(
        1,
        `rgba(1, 8, 24, ${theme.depthVignette ?? 0.58})`,
      );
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
      const alpha =
        0.05 +
        (Math.sin(visualTime * 0.35 + i) + 1) * 0.04 +
        environmentPulse * 0.018;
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

  function drawLightRays(theme, vitality = 0.5) {
    context.save();
    const rayScale =
      (theme.rayAlphaScale || 1) *
      (0.88 + vitality * 0.25 + environmentPulse * 0.14);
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
      context.globalAlpha = ray.alpha * rayScale;
      context.fill();
    }
    if ((theme.causticStrength || 0) > 0) {
      context.strokeStyle = theme.ray;
      context.lineWidth = 1.5;
      context.globalAlpha = theme.causticStrength * (0.65 + vitality * 0.45);
      for (let i = 0; i < 6; i += 1) {
        const cx = 210 + i * 175 + Math.sin(visualTime * 0.6 + i) * 18;
        const cy = 635 + Math.cos(visualTime * 0.7 + i * 1.3) * 8;
        context.beginPath();
        context.ellipse(cx, cy, 42, 7, 0, 0, Math.PI * 2);
        context.stroke();
      }
    }
    context.restore();
  }

  function drawLevelAtmosphere(theme, vitality = 0.5) {
    if (theme.atmosphere === "calm") {
      context.save();
      const warmGlow = context.createRadialGradient(
        640,
        240,
        20,
        640,
        290,
        460,
      );
      warmGlow.addColorStop(
        0,
        `rgba(84, 255, 224, ${0.05 + vitality * 0.05 + environmentPulse * 0.04})`,
      );
      warmGlow.addColorStop(1, "rgba(10, 40, 62, 0)");
      context.fillStyle = warmGlow;
      context.fillRect(0, 0, WIDTH, HEIGHT);
      context.restore();
      return;
    }

    if (theme.atmosphere === "current" || theme.atmosphere === "tidal") {
      context.save();
      context.lineCap = "round";
      const isTidal = theme.atmosphere === "tidal";
      const laneCount = isTidal ? 5 : 4;
      for (let lane = 0; lane < laneCount; lane += 1) {
        const topLane = lane < 2;
        const y = topLane
          ? 110 + lane * 34
          : isTidal && lane === 4
            ? 360
            : 618 + (lane - 2) * 32;
        const phase = visualTime * (theme.currentSpeed * 0.36) + lane;
        const driftA = Math.sin(phase) * (isTidal ? 16 : 10);
        const driftB = Math.sin(phase + 2.3) * (isTidal ? 19 : 13);
        context.beginPath();
        context.moveTo(0, y);
        context.bezierCurveTo(
          320,
          y + driftA,
          900,
          y + driftB,
          WIDTH,
          y + Math.sin(phase + 4.1) * 9,
        );
        context.globalAlpha =
          (lane % 2 === 0 ? 0.12 : 0.07) +
          vitality * 0.05 +
          environmentPulse * 0.06;
        context.strokeStyle =
          lane === 1 && !isTidal ? theme.coralAccent : theme.current;
        context.lineWidth = lane % 2 === 0 ? 2 : 1.1;
        context.setLineDash(lane % 2 === 0 ? CURRENT_DASH : SOLID_DASH);
        context.lineDashOffset = -visualTime * (12 * theme.currentSpeed);
        context.stroke();
      }
      if (isTidal && currentBarriers.length > 0) {
        for (let idx = 0; idx < currentBarriers.length; idx += 1) {
          const barrier = currentBarriers[idx];
          const pylonX = idx % 2 === 0 ? 255 : WIDTH - 255;
          const pylonY = 230 + idx * 115;
          context.setLineDash(SOLID_DASH);
          context.globalAlpha = barrier.open ? 0.28 : 0.16;
          context.strokeStyle = barrier.open ? "#68ffe2" : "#ff85a1";
          context.lineWidth = 1.5;
          context.beginPath();
          context.arc(pylonX, pylonY, 16, 0, Math.PI * 2);
          context.stroke();
        }
      }
      context.setLineDash(SOLID_DASH);
      context.restore();
      return;
    }

    if (theme.atmosphere === "pressure") {
      context.save();
      const level = getCurrentLevelConfiguration();
      const [safeMin, safeMax] = level?.completionRequirements?.pressureRange || [
        0.45, 0.8,
      ];
      const pressureSafe =
        gameState.pressure >= safeMin && gameState.pressure <= safeMax;
      context.globalAlpha = 0.08 + vitality * 0.04 + environmentPulse * 0.04;
      context.strokeStyle = pressureSafe ? theme.ray : "#ffb184";
      context.lineWidth = 1.2;
      for (let ring = 0; ring < 4; ring += 1) {
        const radius = 62 + ring * 29 + Math.sin(visualTime * 0.24 + ring) * 3;
        context.beginPath();
        context.arc(112, 362, radius, -Math.PI * 0.46, Math.PI * 0.46);
        context.stroke();
        context.beginPath();
        context.arc(1168, 362, radius, Math.PI * 0.54, Math.PI * 1.46);
        context.stroke();
      }
      if (!pressureSafe && gameState.currentScreen === SCREEN_STATES.PLAYING) {
        const edgeWarn = context.createRadialGradient(
          640,
          360,
          280,
          640,
          360,
          720,
        );
        edgeWarn.addColorStop(0, "rgba(255, 130, 96, 0)");
        edgeWarn.addColorStop(1, "rgba(255, 118, 92, 0.12)");
        context.globalAlpha = 0.7;
        context.fillStyle = edgeWarn;
        context.fillRect(0, 0, WIDTH, HEIGHT);
      }
      context.restore();
      return;
    }

    if (theme.atmosphere === "final") {
      context.save();
      context.globalAlpha = 0.88 + environmentPulse * 0.12;
      const light = context.createRadialGradient(640, 345, 20, 640, 345, 560);
      light.addColorStop(
        0,
        `rgba(151, 129, 255, ${0.075 + vitality * 0.08})`,
      );
      light.addColorStop(
        0.55,
        `rgba(105, 159, 255, ${0.035 + vitality * 0.04})`,
      );
      light.addColorStop(1, "rgba(4, 10, 32, 0)");
      context.fillStyle = light;
      context.fillRect(0, 0, WIDTH, HEIGHT);

      context.strokeStyle = theme.coralAccent;
      context.lineWidth = 1;
      context.globalAlpha = 0.08 + vitality * 0.12;
      for (let i = 0; i < 3; i += 1) {
        const y = 210 + i * 140;
        context.beginPath();
        context.moveTo(20, y);
        context.quadraticCurveTo(140, y - 24, 240, y + 12);
        context.moveTo(WIDTH - 20, y);
        context.quadraticCurveTo(WIDTH - 140, y - 24, WIDTH - 240, y + 12);
        context.stroke();
      }
      context.restore();
    }
  }

  function drawReefFish(theme, vitality = 0.5) {
    const colors = theme.fishColors || [theme.coral];
    const fishCount = Math.min(theme.fishCount || 0, reefFish.length);
    if (fishCount === 0 && !schoolEvent?.active) {
      return;
    }

    context.save();
    const alphaBase = 0.34 + vitality * 0.24;
    for (let index = 0; index < fishCount; index += 1) {
      const fish = reefFish[index];
      const color = colors[fish.colorIndex % colors.length];
      drawSingleFish(
        fish.x,
        fish.y,
        fish.size,
        fish.direction,
        color,
        alphaBase,
        fish.phase,
      );
    }

    if (schoolEvent?.active) {
      const schoolAlpha = schoolEvent.celebratory ? 0.62 : 0.45;
      for (let index = 0; index < 6; index += 1) {
        const fish = reefFish[index % reefFish.length];
        const fx =
          schoolEvent.x -
          schoolEvent.direction * fish.schoolOffsetX * (index + 1) * 0.45;
        const fy =
          schoolEvent.y +
          fish.schoolOffsetY +
          Math.sin(visualTime * 2.4 + index) * 7;
        drawSingleFish(
          fx,
          fy,
          5.2 + (index % 2) * 1.4,
          schoolEvent.direction,
          colors[index % colors.length],
          schoolAlpha,
          index * 0.8,
        );
      }
    }
    context.restore();
  }

  function drawSingleFish(x, y, size, direction, color, alpha, phase) {
    const tailWag = reducedMotionPreference?.matches
      ? 0
      : Math.sin(visualTime * 7 + phase) * 2.1;
    context.save();
    context.translate(x, y);
    context.scale(direction, 1);
    context.globalAlpha = alpha;
    context.fillStyle = color;
    context.shadowColor = color;
    context.shadowBlur = 6;
    context.beginPath();
    context.ellipse(0, 0, size, size * 0.48, 0, 0, Math.PI * 2);
    context.fill();
    context.beginPath();
    context.moveTo(-size * 0.85, 0);
    context.lineTo(-size * 1.55, -size * 0.48 + tailWag * 0.3);
    context.lineTo(-size * 1.55, size * 0.48 + tailWag * 0.3);
    context.closePath();
    context.fill();
    context.restore();
  }

  function drawDeepOrganisms(theme, vitality = 0.5) {
    const count = Math.min(theme.organismCount || 0, deepOrganisms.length);
    if (count === 0) {
      return;
    }

    context.save();
    for (let index = 0; index < count; index += 1) {
      const organism = deepOrganisms[index];
      const pulse = 0.72 + Math.sin(visualTime * 1.7 + organism.phase) * 0.28;
      context.globalAlpha = organism.alpha * pulse * (0.85 + vitality * 0.45);
      context.fillStyle = index % 2 === 0 ? theme.coral : theme.coralAccent;
      context.shadowColor = context.fillStyle;
      context.shadowBlur = 10;
      context.beginPath();
      context.arc(
        organism.x,
        organism.y,
        organism.radius,
        Math.PI,
        Math.PI * 2,
      );
      context.fill();
      context.strokeStyle = context.fillStyle;
      context.lineWidth = 0.9;
      context.beginPath();
      context.moveTo(organism.x - organism.radius * 0.4, organism.y);
      context.lineTo(
        organism.x - organism.radius * 0.5,
        organism.y + organism.radius * 1.6,
      );
      context.moveTo(organism.x + organism.radius * 0.4, organism.y);
      context.lineTo(
        organism.x + organism.radius * 0.5,
        organism.y + organism.radius * 1.6,
      );
      context.stroke();
    }
    context.restore();
  }

  function drawEnvironmentalEvent(theme) {
    if (!environmentalEvent) {
      return;
    }
    const progress = environmentalEvent.elapsed / environmentalEvent.duration;
    const fade = Math.sin(Math.min(1, progress) * Math.PI);
    if (fade <= 0) {
      return;
    }

    context.save();
    if (environmentalEvent.type === "gentle-current-surge") {
      context.globalAlpha = 0.16 * fade * environmentalEvent.intensity;
      context.strokeStyle = environmentalEvent.color;
      context.lineWidth = 2.5;
      const waveX = progress * WIDTH;
      context.beginPath();
      context.moveTo(waveX, 95);
      context.quadraticCurveTo(waveX + 44, HEIGHT / 2, waveX, HEIGHT - 70);
      context.stroke();
    } else {
      const maxRadius =
        environmentalEvent.type === "final-victory-bloom"
          ? 540
          : environmentalEvent.type === "objective-energy-pulse"
            ? 280
            : 185;
      const radius = reducedMotionPreference?.matches
        ? maxRadius * 0.45
        : 24 + progress * maxRadius;
      context.globalAlpha = 0.24 * fade * environmentalEvent.intensity;
      context.strokeStyle = environmentalEvent.color;
      context.shadowColor = environmentalEvent.color;
      context.shadowBlur = 18;
      context.lineWidth =
        environmentalEvent.type === "final-victory-bloom" ? 3 : 2;
      context.beginPath();
      context.arc(
        environmentalEvent.x,
        environmentalEvent.y,
        radius,
        0,
        Math.PI * 2,
      );
      context.stroke();
      if (environmentalEvent.type === "final-victory-bloom") {
        context.globalAlpha = 0.14 * fade;
        context.strokeStyle = theme.coral;
        context.beginPath();
        context.arc(
          environmentalEvent.x,
          environmentalEvent.y,
          radius * 0.68,
          0,
          Math.PI * 2,
        );
        context.stroke();
      }
    }
    context.restore();
  }

  function drawCompletionLighting(theme) {
    const victory = gameState.currentScreen === SCREEN_STATES.FINAL_VICTORY;
    const wave = reducedMotionPreference?.matches
      ? 0
      : Math.sin(visualTime * 1.8) * 18;
    const glow = context.createRadialGradient(
      WIDTH / 2,
      HEIGHT / 2,
      24,
      WIDTH / 2,
      HEIGHT / 2,
      (victory ? 580 : 400) + wave,
    );
    glow.addColorStop(
      0,
      victory ? "rgba(186, 152, 255, 0.18)" : "rgba(125, 255, 226, 0.12)",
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

  function drawSeaPlants(theme, vitality = 0.5) {
    const swayScale = (theme.swayMultiplier || 1) * (1 + environmentPulse * 0.25);
    const glowScale = 0.8 + vitality * 0.5 + environmentPulse * 0.35;
    drawKelp(47, 624, 126, 4, 0.15, theme.coral, swayScale, glowScale);
    drawKelp(1230, 613, 144, 5, 0.18, theme.current, swayScale, glowScale);
    drawKelp(270, 640, 77, 3, 0.12, theme.coralAccent, swayScale, glowScale);
    drawKelp(1000, 635, 88, 3, 0.13, theme.current, swayScale, glowScale);
  }

  function drawKelp(
    x,
    baseY,
    height,
    fronds,
    phase,
    color,
    swayScale = 1,
    glowScale = 1,
  ) {
    context.save();
    context.lineCap = "round";
    context.lineJoin = "round";
    for (let i = 0; i < fronds; i += 1) {
      const offset = (i - (fronds - 1) / 2) * 11;
      const sway =
        Math.sin(visualTime * 0.8 * swayScale + phase + i * 0.65) * swayScale;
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
      context.globalAlpha = Math.min(0.86, 0.54 + glowScale * 0.12);
      context.lineWidth = 5 - (i % 2);
      context.shadowColor = color;
      context.shadowBlur = 10 * glowScale;
      context.stroke();

      context.shadowBlur = 0;
      context.globalAlpha = Math.min(0.8, 0.34 + glowScale * 0.18);
      context.fillStyle = "#b5fff1";
      context.beginPath();
      context.arc(tipX, tipY, 2.1, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawCoralFormations(theme, vitality = 0.5) {
    const glowBoost = 0.82 + vitality * 0.45 + environmentPulse * 0.4;
    drawBranchingCoral(92, 584, 1.02, theme.coral, 0.8, glowBoost);
    drawBranchingCoral(197, 595, 0.68, theme.coralAccent, 2.1, glowBoost);
    drawFanCoral(314, 626, 0.76, theme.current, 1.4, glowBoost);
    drawBranchingCoral(1184, 576, 1.08, theme.current, 2.8, glowBoost);
    drawBranchingCoral(1082, 597, 0.7, theme.coralAccent, 0.3, glowBoost);
    drawFanCoral(963, 632, 0.82, theme.coral, 2.4, glowBoost);
    drawMushroomCoral(48, 617, 0.88, theme.coral, 1.1, glowBoost);
    drawMushroomCoral(1245, 608, 0.9, theme.coralAccent, 2.7, glowBoost);
  }

  function drawBranchingCoral(x, baseY, scale, color, phase, glowBoost = 1) {
    const pulse =
      (0.78 + (Math.sin(visualTime * 1.35 + phase) + 1) * 0.12) * glowBoost;

    context.save();
    context.translate(x, baseY);
    context.scale(scale, scale);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.shadowColor = color;
    context.shadowBlur = 19 * pulse;
    context.strokeStyle = color;
    context.globalAlpha = Math.min(0.95, 0.68 + glowBoost * 0.12);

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

  function drawFanCoral(x, baseY, scale, color, phase, glowBoost = 1) {
    const pulse =
      (0.72 + (Math.sin(visualTime * 1.1 + phase) + 1) * 0.14) * glowBoost;
    context.save();
    context.translate(x, baseY);
    context.scale(scale, scale);
    context.lineCap = "round";
    context.strokeStyle = color;
    context.shadowColor = color;
    context.shadowBlur = 15 * pulse;
    context.globalAlpha = Math.min(0.92, 0.62 + glowBoost * 0.12);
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

  function drawMushroomCoral(x, baseY, scale, color, phase, glowBoost = 1) {
    const pulse =
      (0.8 + (Math.sin(visualTime * 1.55 + phase) + 1) * 0.12) * glowBoost;
    context.save();
    context.translate(x, baseY);
    context.scale(scale, scale);
    context.shadowColor = color;
    context.shadowBlur = 16 * pulse;
    context.fillStyle = color;
    context.globalAlpha = Math.min(0.92, 0.66 + glowBoost * 0.12);

    for (let i = 0; i < 3; i += 1) {
      const offset = (i - 1) * 23;
      const height = 28 + (i % 2) * 13;
      context.fillRect(offset - 3, -height, 6, height);
      context.beginPath();
      context.ellipse(offset, -height, 13, 7, 0, Math.PI, Math.PI * 2);
      context.fill();
      context.fillStyle = "#d4ffff";
      context.globalAlpha = Math.min(0.85, 0.36 + glowBoost * 0.16);
      context.beginPath();
      context.arc(offset, -height - 1, 2.2, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = color;
      context.globalAlpha = Math.min(0.92, 0.66 + glowBoost * 0.12);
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

  function getPlayerAnalytics() {
    const statistics = gameState.statistics;
    const summary = getPerformanceSummary();
    const totalDiscoveries = DISCOVERY_IDS.size + CLUE_IDS.size;
    const foundDiscoveries =
      gameState.discoveredObjects.length + gameState.discoveredClues.length;
    const totalMissions =
      LEVEL_CONFIGS.length + SIDE_MISSION_IDS.size;
    const completedMissions =
      gameState.completedLevels.length + gameState.completedSideMissions.length;
    const totalStarsAvailable = LEVEL_CONFIGS.length * 3;
    const earnedBestStars = LEVEL_CONFIGS.reduce(
      (sum, level) =>
        sum + (statistics.bestPerformanceByLevel[level.id]?.stars || 0),
      0,
    );
    const mistakeEntries = Object.entries(statistics.mistakesByType || {}).sort(
      (a, b) => b[1] - a[1],
    );
    const dominantMistakeType =
      mistakeEntries[0] && mistakeEntries[0][1] > 0 ? mistakeEntries[0][0] : null;
    const maxTier = Math.max(
      0,
      ...gameState.unlockedLevels.map((id) => getAdaptiveSupportTier(id)),
    );
    const performanceStatus =
      maxTier >= 2 || (summary.failedAttempts >= 3 && summary.successRate < 45)
        ? "STRUGGLING"
        : statistics.consecutiveSuccesses >= 2 ||
            (gameState.completedLevels.length >= 2 && summary.successRate >= 75)
          ? "COMFORTABLE"
          : "STEADY";

    return {
      totalPlaytime: statistics.totalPlaytime || 0,
      levelsCompleted: gameState.completedLevels.length,
      totalLevels: LEVEL_CONFIGS.length,
      totalMissionsCompleted: completedMissions,
      totalMissions,
      discoveriesFound: foundDiscoveries,
      totalDiscoveries,
      achievementsEarned: gameState.achievements.length,
      totalAchievements: ACHIEVEMENTS.length,
      averageCompletionTime: summary.averageCompletionTime,
      totalRetries: statistics.totalRetries || 0,
      totalMistakes: statistics.totalMistakes || 0,
      dominantMistakeType,
      successRate: summary.successRate,
      bestStars: earnedBestStars,
      totalStarsAvailable,
      performanceStatus,
      cooperative: {
        completedLevels: gameState.cooperativeProgress.completedLevels.length,
        achievementsEarned: gameState.cooperativeProgress.achievements.length,
        totalAchievements: COOPERATIVE_ACHIEVEMENTS.length,
        teamScore: gameState.cooperativeProgress.teamScore,
      },
    };
  }

  function getLevelReplayStatus(levelId) {
    const story = CAMPAIGN_STORY[levelId - 1];
    if (!story) {
      return null;
    }
    const best = gameState.statistics.bestPerformanceByLevel[levelId] || null;
    const discoveryMissing = !gameState.discoveredObjects.includes(
      story.discovery.id,
    );
    const clueMissing = !gameState.discoveredClues.includes(
      story.environmentalObject.id,
    );
    const missingMissions = story.sideMissions.filter(
      (m) => !gameState.completedSideMissions.includes(m.id),
    ).length;
    return {
      stars: best?.stars || 0,
      bestScore: best?.score || 0,
      discoveryMissing,
      clueMissing,
      missingMissions,
    };
  }

  function getPersonalizedRecommendations() {
    const dismissed = new Set(gameState.dismissedRecommendations);
    const recommendations = [];

    // 1. Unlocked level with incomplete discovery or reef feature
    for (const level of LEVEL_CONFIGS) {
      if (!gameState.unlockedLevels.includes(level.id)) continue;
      const status = getLevelReplayStatus(level.id);
      if (status && (status.discoveryMissing || status.clueMissing)) {
        recommendations.push({
          id: `explore-${level.id}`,
          type: "explore",
          levelId: level.id,
          mode: "CAMPAIGN",
          title: `Explore Sector ${String(level.id).padStart(2, "0")} (${level.name})`,
          reason: status.discoveryMissing
            ? "A primary reef discovery is still unlogged here."
            : "An environmental reef feature can be inspected here.",
          actionLabel: "DIVE SECTOR",
        });
        break;
      }
    }

    // 2. Completed level with < 3 stars
    for (const levelId of gameState.completedLevels) {
      const best = gameState.statistics.bestPerformanceByLevel[levelId];
      const level = LEVEL_CONFIGS.find((l) => l.id === levelId);
      if (level && (!best || best.stars < 3)) {
        recommendations.push({
          id: `stars-${levelId}`,
          type: "replay-stars",
          levelId,
          mode: "CAMPAIGN",
          title: `Improve ${level.name} (${best?.stars || 0}/3 ★)`,
          reason:
            "Replay with 0 hints and exact rails to earn a 3-star rating without risking your best score.",
          actionLabel: "REPLAY",
        });
        break;
      }
    }

    // 3. Incomplete optional side mission on unlocked level
    for (const level of LEVEL_CONFIGS) {
      if (!gameState.unlockedLevels.includes(level.id)) continue;
      const story = CAMPAIGN_STORY[level.id - 1];
      const openMission = story?.sideMissions.find(
        (m) => !gameState.completedSideMissions.includes(m.id),
      );
      if (openMission) {
        recommendations.push({
          id: `mission-${openMission.id}`,
          type: "side-mission",
          levelId: level.id,
          mode: "CAMPAIGN",
          title: `${openMission.title} (+${openMission.reward} pts)`,
          reason: `Optional mission available in ${level.name}: ${openMission.description}`,
          actionLabel: "ATTEMPT",
        });
        break;
      }
    }

    // 4. Practice struggling mechanic
    const highestUnlocked = Math.max(1, ...gameState.unlockedLevels);
    const highestStats = gameState.statistics.performanceByLevel[highestUnlocked];
    if (highestStats && highestStats.failures >= 2) {
      const level = LEVEL_CONFIGS.find((l) => l.id === highestUnlocked);
      if (level) {
        recommendations.push({
          id: `practice-${level.id}`,
          type: "practice",
          levelId: level.id,
          mode: "PRACTICE",
          title: `Practice ${level.name}`,
          reason:
            "Practice mode lets you rehearse the route freely without affecting campaign statistics.",
          actionLabel: "PRACTICE",
        });
      }
    }

    // 5. Cooperative challenge if available
    const coopNext = gameState.cooperativeProgress.unlockedLevels[0] || 1;
    const coopChallenge = getCooperativeChallenge(coopNext);
    if (
      coopChallenge &&
      !gameState.cooperativeProgress.completedChallenges.includes(coopChallenge.id)
    ) {
      recommendations.push({
        id: `coop-${coopChallenge.id}`,
        type: "coop",
        levelId: coopNext,
        mode: "COOP",
        title: `Co-op: ${coopChallenge.title}`,
        reason: `Local co-op challenge in Sector 0${coopNext}: ${coopChallenge.description}`,
        actionLabel: "PLAY CO-OP",
      });
    }

    return recommendations
      .filter((item) => !dismissed.has(item.id))
      .slice(0, 3);
  }

  function dismissRecommendation(id) {
    if (typeof id !== "string" || gameState.dismissedRecommendations.includes(id)) {
      return false;
    }
    gameState.dismissedRecommendations.push(id);
    window.reefHud?.update();
    return true;
  }

  function getRecommendedChallenge() {
    const daily = getDailyChallenge();
    if (!daily.completed || !daily.challengeRewardClaimed) {
      const level = LEVEL_CONFIGS.find((l) => l.id === daily.levelId);
      return {
        id: `daily:${daily.date}:${daily.challengeId}`,
        mode: "DAILY",
        levelId: daily.levelId,
        title: `Daily: ${daily.challengeTitle}`,
        difficulty: level?.difficulty || "Normal",
        objective: daily.challengeObjective,
        reason: "Today's UTC-seeded challenge is active and awards a one-time bonus.",
      };
    }

    const recent = new Set(gameState.statistics.recentChallengeIds || []);
    for (const level of LEVEL_CONFIGS) {
      if (!gameState.unlockedLevels.includes(level.id)) continue;
      const story = CAMPAIGN_STORY[level.id - 1];
      const candidate = story?.sideMissions.find(
        (m) =>
          !gameState.completedSideMissions.includes(m.id) &&
          !recent.has(m.id),
      );
      if (candidate) {
        return {
          id: candidate.id,
          mode: "CAMPAIGN",
          levelId: level.id,
          title: candidate.title,
          difficulty: level.difficulty,
          objective: candidate.description,
          reason: `Achievable in Sector 0${level.id} (${level.name}) for +${candidate.reward} score.`,
        };
      }
    }

    const coopLevelId = gameState.cooperativeProgress.unlockedLevels[0] || 1;
    const coopChallenge = getCooperativeChallenge(coopLevelId);
    const coopLevel = LEVEL_CONFIGS.find((l) => l.id === coopLevelId);
    return {
      id: coopChallenge.id,
      mode: "COOP",
      levelId: coopLevelId,
      title: `Co-op: ${coopChallenge.title}`,
      difficulty: coopLevel?.difficulty || "Beginner",
      objective: coopChallenge.description,
      reason: "Team up locally to earn co-op achievements and bonus points.",
    };
  }

  function startRecommendedChallenge() {
    const rec = getRecommendedChallenge();
    if (!rec) return false;
    if (rec.id && gameState.statistics.recentChallengeIds) {
      gameState.statistics.recentChallengeIds = [
        ...gameState.statistics.recentChallengeIds.filter((x) => x !== rec.id),
        rec.id,
      ].slice(-5);
      saveGameData();
    }
    if (rec.mode === "DAILY") {
      return startDailyChallenge();
    }
    return startLevel(rec.levelId, rec.mode);
  }

  window.reefGame = {
    state: gameState,
    screens: SCREEN_STATES,
    levels: LEVEL_CONFIGS,
    achievements: ACHIEVEMENTS,
    initGame,
    readSaveData,
    readCooperativeProgress,
    startLevel,
    continueStory,
    cancelStoryIntro,
    getStoryBriefing,
    getCampaignJournal,
    getCampaignSummary,
    discoverCurrentObject: collectCurrentDiscovery,
    discoverCurrentClue: collectEnvironmentalClue,
    triggerEnvironmentalEvent,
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
    getBestScore: () =>
      gameState.activeMode === "COOP"
        ? gameState.cooperativeProgress.bestScore
        : gameState.activeMode === "PRACTICE"
          ? 0
          : bestScore,
    getBestStars: (levelId, mode = gameState.selectedGameMode) =>
      mode === "COOP"
        ? gameState.cooperativeProgress.bestStarsByLevel[levelId] || 0
        : mode === "PRACTICE"
          ? 0
          : gameState.statistics.bestPerformanceByLevel[levelId]?.stars || 0,
    isLevelAvailable,
    selectGameMode,
    getCooperativeDashboard,
    sendTeamMessage,
    setAdaptiveDifficultyEnabled,
    getAdaptiveSupportTier,
    getPerformanceSummary,
    getLevelPerformance,
    getPlayerAnalytics,
    getLevelReplayStatus,
    getPersonalizedRecommendations,
    dismissRecommendation,
    getRecommendedChallenge,
    startRecommendedChallenge,
    generatePuzzleVariation,
    hasValidPuzzleSolution,
    getDailyChallenge,
    getDailyChallengeForDate: createDailyChallengeDefinition,
  };

  initGame();
})();

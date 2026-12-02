(() => {
  "use strict";

  const game = window.reefGame;
  const elements = {
    levelNumber: document.getElementById("levelNumber"),
    levelName: document.getElementById("levelName"),
    levelDifficulty: document.getElementById("levelDifficulty"),
    levelSelect: document.getElementById("levelSelect"),
    pauseButton: document.getElementById("pauseButton"),
    soundButton: document.getElementById("soundButton"),
    pressurePanel: document.getElementById("pressurePanel"),
    pressureStatus: document.getElementById("pressureStatus"),
    pressureValue: document.getElementById("pressureValue"),
    pressureGauge: document.querySelector(".pressure-gauge"),
    pressureSafeBand: document.getElementById("pressureSafeBand"),
    pressureFill: document.getElementById("pressureFill"),
    pressureRange: document.getElementById("pressureRange"),
    sterilizationPercent: document.getElementById("sterilizationPercent"),
    sterilizationTrack: document.querySelector(".progress-track"),
    sterilizationFill: document.getElementById("sterilizationFill"),
    sterilizationStatus: document.getElementById("sterilizationStatus"),
    timerPanel: document.getElementById("timerPanel"),
    timerValue: document.getElementById("timerValue"),
    timerStatus: document.getElementById("timerStatus"),
    levelStatus: document.getElementById("levelStatus"),
    scoreValue: document.getElementById("scoreValue"),
    bestScoreValue: document.getElementById("bestScoreValue"),
    nodeId: document.getElementById("nodeId"),
    nodeCharge: document.getElementById("nodeCharge"),
    nodeConnection: document.getElementById("nodeConnection"),
    nodeFlow: document.getElementById("nodeFlow"),
    pauseOverlay: document.getElementById("pauseOverlay"),
    notifications: document.getElementById("gameNotifications"),
  };

  const notificationDefaults = {
    "connection-success": "Connection established.",
    "invalid-movement": "That movement is not available.",
    "charge-conflict": "Charge types are incompatible.",
    "pressure-warning": "Chamber pressure is outside the safe range.",
    "sterilization-progress": "Sterilization progress updated.",
    "level-completion": "Level complete.",
  };
  const notificationTimeouts = new WeakMap();
  let lastScreen = game.state.currentScreen;
  let lastPressureState = null;
  let lastProgress = Math.floor(game.state.sterilizationProgress);
  let lastLevelId = game.state.currentLevel;
  let unlockedSignature = "";

  function setText(element, value) {
    const text = String(value);
    if (element.textContent !== text) {
      element.textContent = text;
    }
  }

  function getCurrentLevel() {
    return game.levels.find((level) => level.id === game.state.currentLevel);
  }

  function updateLevelSelector() {
    const signature = game.state.unlockedLevels.join(",");
    if (signature !== unlockedSignature) {
      unlockedSignature = signature;
      elements.levelSelect.replaceChildren();

      for (const level of game.levels) {
        const option = document.createElement("option");
        option.value = String(level.id);
        option.textContent = `${String(level.id).padStart(2, "0")} · ${level.name}`;
        option.disabled = !game.state.unlockedLevels.includes(level.id);
        elements.levelSelect.append(option);
      }
    }

    const selectedLevel = String(game.state.currentLevel);
    if (elements.levelSelect.value !== selectedLevel) {
      elements.levelSelect.value = selectedLevel;
    }
  }

  function updateLevelInfo(level) {
    if (!level) {
      return;
    }

    setText(elements.levelNumber, String(level.id).padStart(2, "0"));
    setText(elements.levelName, level.name);
    setText(elements.levelDifficulty, level.difficulty.toUpperCase());
  }

  function updatePressure(level) {
    const pressure = Number.isFinite(game.state.pressure)
      ? game.state.pressure
      : 0;
    const [safeMin, safeMax] =
      level.completionRequirements.pressureRange || [0.4, 1];
    const status =
      pressure < safeMin * 0.65 || pressure > safeMax + (1 - safeMax) * 0.55
        ? "critical"
        : pressure < safeMin || pressure > safeMax
          ? "warning"
          : "normal";
    const gaugeValue = Math.min(1, Math.max(0, pressure));

    elements.pressurePanel.dataset.state = status;
    setText(elements.pressureStatus, status.toUpperCase());
    setText(elements.pressureValue, pressure.toFixed(2));
    setText(
      elements.pressureRange,
      `SAFE RANGE ${safeMin.toFixed(2)} – ${safeMax.toFixed(2)} BAR`,
    );
    elements.pressureGauge.setAttribute("aria-valuenow", gaugeValue.toFixed(2));
    elements.pressureGauge.setAttribute(
      "aria-valuetext",
      `${pressure.toFixed(2)} bar, ${status}`,
    );

    const safeStart = `${Math.min(100, Math.max(0, safeMin * 100))}%`;
    const safeEnd = `${Math.min(100, Math.max(0, safeMax * 100))}%`;
    elements.pressureGauge.style.setProperty("--safe-start", safeStart);
    elements.pressureGauge.style.setProperty("--safe-end", safeEnd);
    elements.pressureSafeBand.style.left = safeStart;
    elements.pressureSafeBand.style.width = `calc(${safeEnd} - ${safeStart})`;
    elements.pressureFill.style.width = `${gaugeValue * 100}%`;

    if (
      lastPressureState !== null &&
      status !== "normal" &&
      status !== lastPressureState
    ) {
      notify("pressure-warning");
    }
    lastPressureState = status;
  }

  function updateSterilization() {
    const percentage = Math.min(
      100,
      Math.max(0, Number(game.state.sterilizationProgress) || 0),
    );
    const roundedProgress = Math.round(percentage);
    const screen = game.state.currentScreen;
    const status =
      screen === game.screens.LEVEL_COMPLETE ||
      screen === game.screens.FINAL_VICTORY
        ? "COMPLETE"
        : percentage >= 100
          ? "STERILIZED"
          : percentage > 0
            ? "IN PROGRESS"
            : "AWAITING INPUT";

    setText(elements.sterilizationPercent, `${roundedProgress}%`);
    setText(elements.sterilizationStatus, status);
    elements.sterilizationTrack.setAttribute(
      "aria-valuenow",
      String(roundedProgress),
    );
    elements.sterilizationFill.style.width = `${percentage}%`;

    const thresholds = [25, 50, 75, 100];
    const reached = thresholds.filter(
      (threshold) => threshold > lastProgress && threshold <= roundedProgress,
    );
    if (reached.length > 0) {
      notify(
        "sterilization-progress",
        `Sterilization progress: ${reached[reached.length - 1]}%.`,
      );
    }
    lastProgress = roundedProgress;
  }

  function formatTime(seconds) {
    const remaining = Math.max(0, Math.ceil(seconds));
    const minutes = Math.floor(remaining / 60);
    const secondsPart = String(remaining % 60).padStart(2, "0");
    return `${String(minutes).padStart(2, "0")}:${secondsPart}`;
  }

  function updateTimer() {
    const state = game.state;
    const hasTimer =
      state.currentScreen === game.screens.PLAYING ||
      state.currentScreen === game.screens.PAUSED ||
      state.currentScreen === game.screens.GAME_OVER ||
      state.currentScreen === game.screens.LEVEL_COMPLETE ||
      state.currentScreen === game.screens.FINAL_VICTORY;
    const timer = Math.max(0, Number(state.timer) || 0);
    const severity = timer <= 10 ? "critical" : timer <= 30 ? "warning" : "normal";

    setText(elements.timerValue, hasTimer ? formatTime(timer) : "--:--");
    setText(
      elements.timerStatus,
      state.currentScreen === game.screens.PAUSED
        ? "TIMER PAUSED"
        : state.currentScreen === game.screens.GAME_OVER
          ? "TIME EXPIRED"
          : hasTimer
            ? "DIVE SYSTEM ACTIVE"
            : "DIVE NOT STARTED",
    );
    elements.timerPanel.dataset.state =
      hasTimer && state.currentScreen !== game.screens.GAME_OVER
        ? severity
        : "normal";
  }

  function updateScoreAndStatus() {
    const statusByScreen = {
      [game.screens.MAIN_MENU]: "READY",
      [game.screens.LEVEL_SELECT]: "READY",
      [game.screens.HOW_TO_PLAY]: "READY",
      [game.screens.PLAYING]: "ACTIVE",
      [game.screens.PAUSED]: "PAUSED",
      [game.screens.LEVEL_COMPLETE]: "COMPLETE",
      [game.screens.GAME_OVER]: "TIME EXPIRED",
      [game.screens.FINAL_VICTORY]: "VICTORY",
    };

    setText(elements.scoreValue, Math.max(0, Math.floor(game.state.score)));
    setText(elements.bestScoreValue, game.getBestScore());
    setText(
      elements.levelStatus,
      statusByScreen[game.state.currentScreen] || "READY",
    );
  }

  function updateNodeInfo(level) {
    const selected = game.state.selectedNode;
    if (!selected) {
      setText(elements.nodeId, "NONE");
      setText(elements.nodeCharge, "—");
      setText(elements.nodeConnection, "NO NODE SELECTED");
      setText(elements.nodeFlow, "STANDBY");
      return;
    }

    const nodeId = typeof selected === "string" ? selected : selected.id;
    const node = level.nodeConfiguration.nodes.find(
      (candidate) => candidate.id === nodeId,
    );
    const connected =
      typeof selected === "object" &&
      (selected.connected === true || selected.isConnected === true);
    const charge =
      typeof selected === "object" && selected.charge
        ? selected.charge
        : node?.charge || "unknown";
    const connectionStatus =
      typeof selected === "object" && selected.connectionStatus
        ? selected.connectionStatus
        : connected
          ? "CONNECTED"
          : "NOT CONNECTED";
    const energyFlow =
      typeof selected === "object" && selected.energyFlowStatus
        ? selected.energyFlowStatus
        : connected
          ? "FLOWING"
          : "IDLE";

    setText(elements.nodeId, nodeId || "UNKNOWN");
    setText(elements.nodeCharge, String(charge).toUpperCase());
    setText(elements.nodeConnection, String(connectionStatus).toUpperCase());
    setText(elements.nodeFlow, String(energyFlow).toUpperCase());
  }

  function updateControls() {
    const state = game.state;
    const buttonLabels = {
      [game.screens.MAIN_MENU]: "START DIVE",
      [game.screens.LEVEL_SELECT]: "START DIVE",
      [game.screens.HOW_TO_PLAY]: "START DIVE",
      [game.screens.PLAYING]: "PAUSE DIVE",
      [game.screens.PAUSED]: "RESUME DIVE",
      [game.screens.LEVEL_COMPLETE]: "NEXT LEVEL",
      [game.screens.GAME_OVER]: "RETRY DIVE",
      [game.screens.FINAL_VICTORY]: "REPLAY FINAL",
    };

    setText(
      elements.pauseButton,
      buttonLabels[state.currentScreen] || "START DIVE",
    );
    elements.soundButton.setAttribute(
      "aria-pressed",
      String(state.soundEnabled),
    );
    setText(elements.soundButton, state.soundEnabled ? "SOUND ON" : "SOUND OFF");
    elements.pauseOverlay.hidden = state.currentScreen !== game.screens.PAUSED;
  }

  function updateScreenNotifications() {
    const screen = game.state.currentScreen;
    if (
      screen !== lastScreen &&
      (screen === game.screens.LEVEL_COMPLETE ||
        screen === game.screens.FINAL_VICTORY)
    ) {
      const level = getCurrentLevel();
      notify(
        "level-completion",
        screen === game.screens.FINAL_VICTORY
          ? "All five reef sectors are stable. Final victory!"
          : `${level.name} complete. The next level is unlocked.`,
      );
    }
    lastScreen = screen;
  }

  function notify(type, message = notificationDefaults[type], duration = 3200) {
    if (!Object.hasOwn(notificationDefaults, type)) {
      return false;
    }

    const notification = document.createElement("div");
    notification.className = "game-notification";
    notification.dataset.type = type;
    notification.setAttribute("role", "status");
    notification.textContent = message || notificationDefaults[type];

    while (elements.notifications.children.length >= 3) {
      const oldest = elements.notifications.firstElementChild;
      window.clearTimeout(notificationTimeouts.get(oldest));
      oldest.remove();
    }

    elements.notifications.append(notification);
    requestAnimationFrame(() => notification.classList.add("is-visible"));

    const timeout = window.setTimeout(() => {
      notification.classList.remove("is-visible");
      window.setTimeout(() => notification.remove(), 240);
    }, Math.max(1000, Math.min(duration, 8000)));
    notificationTimeouts.set(notification, timeout);
    return true;
  }

  function activateMainButton() {
    const state = game.state;
    if (state.currentScreen === game.screens.PLAYING) {
      game.pauseGame();
    } else if (state.currentScreen === game.screens.PAUSED) {
      game.resumeGame();
    } else if (state.currentScreen === game.screens.LEVEL_COMPLETE) {
      game.startLevel(state.currentLevel + 1);
    } else {
      game.startLevel(state.currentLevel);
    }
  }

  elements.pauseButton.addEventListener("click", activateMainButton);
  elements.soundButton.addEventListener("click", () => {
    game.setSoundEnabled(!game.state.soundEnabled);
  });
  elements.levelSelect.addEventListener("change", () => {
    const levelId = Number(elements.levelSelect.value);
    if (!game.startLevel(levelId)) {
      elements.levelSelect.value = String(game.state.currentLevel);
    }
  });

  function update() {
    const level = getCurrentLevel();
    if (!level) {
      return;
    }

    if (game.state.currentLevel !== lastLevelId) {
      lastLevelId = game.state.currentLevel;
      lastProgress = Math.floor(game.state.sterilizationProgress);
      lastPressureState = null;
    }

    updateLevelSelector();
    updateLevelInfo(level);
    updatePressure(level);
    updateSterilization();
    updateTimer();
    updateScoreAndStatus();
    updateNodeInfo(level);
    updateControls();
    updateScreenNotifications();
  }

  window.reefHud = { update, notify };
  update();
})();

(() => {
  "use strict";

  const game = window.reefGame;
  const elements = {
    gameplayHud: document.getElementById("gameplayHud"),
    mainMenuScreen: document.getElementById("mainMenuScreen"),
    gameModeScreen: document.getElementById("gameModeScreen"),
    levelSelectScreen: document.getElementById("levelSelectScreen"),
    levelSelectTitle: document.getElementById("levelSelectTitle"),
    levelSelectDescription: document.getElementById("levelSelectDescription"),
    dailyChallengeScreen: document.getElementById("dailyChallengeScreen"),
    levelCards: document.getElementById("levelCards"),
    dailyMenuStatus: document.getElementById("dailyMenuStatus"),
    dailyChallengeDate: document.getElementById("dailyChallengeDate"),
    dailyChallengeStatus: document.getElementById("dailyChallengeStatus"),
    dailyChallengeLevelName: document.getElementById("dailyChallengeLevelName"),
    dailyChallengeDescription: document.getElementById("dailyChallengeDescription"),
    dailyChallengeObjective: document.getElementById("dailyChallengeObjective"),
    dailyChallengeBonus: document.getElementById("dailyChallengeBonus"),
    dailyChallengeLayout: document.getElementById("dailyChallengeLayout"),
    dailyChallengeRecord: document.getElementById("dailyChallengeRecord"),
    dailyChallengeStart: document.getElementById("dailyChallengeStart"),
    howToScreen: document.getElementById("howToScreen"),
    settingsScreen: document.getElementById("settingsScreen"),
    progressScreen: document.getElementById("progressScreen"),
    creditsScreen: document.getElementById("creditsScreen"),
    storyIntroScreen: document.getElementById("storyIntroScreen"),
    storyLevelLabel: document.getElementById("storyLevelLabel"),
    storyIntroTitle: document.getElementById("storyIntroTitle"),
    storyIntroText: document.getElementById("storyIntroText"),
    storyMainMissionTitle: document.getElementById("storyMainMissionTitle"),
    storyMainMissionDescription: document.getElementById(
      "storyMainMissionDescription",
    ),
    storyMainMissionStatus: document.getElementById(
      "storyMainMissionStatus",
    ),
    storySideMissionList: document.getElementById("storySideMissionList"),
    journalDialog: document.getElementById("discoveryJournalDialog"),
    journalCampaignSummary: document.getElementById("journalCampaignSummary"),
    journalEntries: document.getElementById("journalEntries"),
    completedLevelCount: document.getElementById("completedLevelCount"),
    highestUnlockedLevel: document.getElementById("highestUnlockedLevel"),
    progressBestScore: document.getElementById("progressBestScore"),
    completionPercent: document.getElementById("completionPercent"),
    progressPercent: document.getElementById("progressPercent"),
    campaignProgressBar: document.getElementById("campaignProgressBar"),
    campaignProgressFill: document.getElementById("campaignProgressFill"),
    achievementCount: document.getElementById("achievementCount"),
    achievementCards: document.getElementById("achievementCards"),
    statTotalCompletions: document.getElementById("statTotalCompletions"),
    statTotalAttempts: document.getElementById("statTotalAttempts"),
    statTotalConnections: document.getElementById("statTotalConnections"),
    statTotalHints: document.getElementById("statTotalHints"),
    statTotalStars: document.getElementById("statTotalStars"),
    statDailyCompletions: document.getElementById("statDailyCompletions"),
    statAverageCompletionTime: document.getElementById(
      "statAverageCompletionTime",
    ),
    statSuccessRate: document.getElementById("statSuccessRate"),
    statFailedAttempts: document.getElementById("statFailedAttempts"),
    statHintEfficiency: document.getElementById("statHintEfficiency"),
    statChallengeCompletions: document.getElementById(
      "statChallengeCompletions",
    ),
    statInvalidConnections: document.getElementById("statInvalidConnections"),
    statTotalPlaytime: document.getElementById("statTotalPlaytime"),
    statTotalRetries: document.getElementById("statTotalRetries"),
    statOptionalMissions: document.getElementById("statOptionalMissions"),
    statDiscoveryCompletion: document.getElementById("statDiscoveryCompletion"),
    statAchievementsEarned: document.getElementById("statAchievementsEarned"),
    statCoopAchievements: document.getElementById("statCoopAchievements"),
    analyticsBreakdown: document.getElementById("analyticsBreakdown"),
    recommendationList: document.getElementById("recommendationList"),
    recommendedChallengeCard: document.getElementById("recommendedChallengeCard"),
    recommendedChallengeMeta: document.getElementById("recommendedChallengeMeta"),
    recommendedChallengeTitle: document.getElementById("recommendedChallengeTitle"),
    recommendedChallengeReason: document.getElementById("recommendedChallengeReason"),
    levelPerformanceCards: document.getElementById("levelPerformanceCards"),
    recommendationCards: document.getElementById("recommendationCards"),
    challengeSuggestionCards: document.getElementById("challengeSuggestionCards"),
    resetDialog: document.getElementById("resetProgressDialog"),
    masterVolume: document.getElementById("masterVolume"),
    masterVolumeValue: document.getElementById("masterVolumeValue"),
    pauseMasterVolume: document.getElementById("pauseMasterVolume"),
    pauseMasterVolumeValue: document.getElementById("pauseMasterVolumeValue"),
    displayScale: document.getElementById("displayScale"),
    difficultyMode: document.getElementById("difficultyMode"),
    adaptiveDifficultyToggle: document.getElementById(
      "adaptiveDifficultyToggle",
    ),
    adaptiveSupportStatus: document.getElementById("adaptiveSupportStatus"),
    levelNumber: document.getElementById("levelNumber"),
    levelName: document.getElementById("levelName"),
    levelDifficulty: document.getElementById("levelDifficulty"),
    activeModeBadge: document.getElementById("activeModeBadge"),
    levelSelect: document.getElementById("levelSelect"),
    hintButton: document.getElementById("hintButton"),
    hintCount: document.getElementById("hintCount"),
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
    nodePosition: document.getElementById("nodePosition"),
    nodeEnergy: document.getElementById("nodeEnergy"),
    nodeConnection: document.getElementById("nodeConnection"),
    nodeFlow: document.getElementById("nodeFlow"),
    nodeSelection: document.getElementById("nodeSelection"),
    railTotal: document.getElementById("railTotal"),
    railActive: document.getElementById("railActive"),
    railInactive: document.getElementById("railInactive"),
    connectionStart: document.getElementById("connectionStart"),
    connectionDestination: document.getElementById("connectionDestination"),
    networkStatus: document.getElementById("networkStatus"),
    missionObjective: document.getElementById("missionObjective"),
    optionalChallengeStatus: document.getElementById(
      "optionalChallengeStatus",
    ),
    chargeReserve: document.getElementById("chargeReserve"),
    barrierStatus: document.getElementById("barrierStatus"),
    comboStatus: document.getElementById("comboStatus"),
    pauseOverlay: document.getElementById("pauseOverlay"),
    pauseLevelInfo: document.getElementById("pauseLevelInfo"),
    teamDashboardButton: document.getElementById("teamDashboardButton"),
    cooperativeStatusBanner: document.getElementById(
      "cooperativeStatusBanner",
    ),
    cooperativeTurnLabel: document.getElementById("cooperativeTurnLabel"),
    cooperativeMissionProgress: document.getElementById(
      "cooperativeMissionProgress",
    ),
    teamDashboardDialog: document.getElementById("teamDashboardDialog"),
    teamPlayerOneProgress: document.getElementById("teamPlayerOneProgress"),
    teamPlayerOneLifetime: document.getElementById("teamPlayerOneLifetime"),
    teamPlayerTwoProgress: document.getElementById("teamPlayerTwoProgress"),
    teamPlayerTwoLifetime: document.getElementById("teamPlayerTwoLifetime"),
    teamMissionStatus: document.getElementById("teamMissionStatus"),
    teamScoreValue: document.getElementById("teamScoreValue"),
    teamDiscoveryCount: document.getElementById("teamDiscoveryCount"),
    teamChallengeCount: document.getElementById("teamChallengeCount"),
    teamChallengeStatus: document.getElementById("teamChallengeStatus"),
    teamSectorCount: document.getElementById("teamSectorCount"),
    teamAchievementList: document.getElementById("teamAchievementList"),
    teamMessageStatus: document.getElementById("teamMessageStatus"),
    resultOverlay: document.getElementById("missionResultOverlay"),
    resultSigil: document.getElementById("missionResultSigil"),
    resultKicker: document.getElementById("missionResultKicker"),
    resultTitle: document.getElementById("missionResultTitle"),
    resultMessage: document.getElementById("missionResultMessage"),
    resultFeedbackLine: document.getElementById("missionFeedbackLine"),
    resultStoryTransition: document.getElementById(
      "missionStoryTransition",
    ),
    resultStoryTransitionText: document.getElementById(
      "missionStoryTransitionText",
    ),
    cooperativeResultSummary: document.getElementById(
      "cooperativeResultSummary",
    ),
    cooperativeResultMission: document.getElementById(
      "cooperativeResultMission",
    ),
    cooperativeResultChallenge: document.getElementById(
      "cooperativeResultChallenge",
    ),
    cooperativeResultPlayers: document.getElementById(
      "cooperativeResultPlayers",
    ),
    resultSideMissionSummary: document.getElementById(
      "missionSideMissionSummary",
    ),
    campaignFinalSummary: document.getElementById("campaignFinalSummary"),
    campaignFinalSummaryText: document.getElementById(
      "campaignFinalSummaryText",
    ),
    campaignBestPerformance: document.getElementById(
      "campaignBestPerformance",
    ),
    resultCompletionStatus: document.getElementById("missionCompletionStatus"),
    resultCompletionLevels: document.querySelectorAll(
      "#missionCompletionStatus [data-completion-level]",
    ),
    resultScore: document.getElementById("missionResultScore"),
    missionStarRating: document.getElementById("missionStarRating"),
    missionStars: document.getElementById("missionStars"),
    missionStarCount: document.getElementById("missionStarCount"),
    resultPrimary: document.getElementById("missionResultPrimary"),
    resultReplay: document.getElementById("missionResultReplay"),
    notifications: document.getElementById("gameNotifications"),
  };

  const notificationDefaults = {
    "connection-success": "Connection established.",
    "connection-disconnected": "Connection removed.",
    "node-moved": "Node moved.",
    "invalid-movement": "That movement is not available.",
    "charge-conflict": "Charge types are incompatible.",
    "pressure-warning": "Chamber pressure is outside the safe range.",
    "sterilization-progress": "Sterilization progress updated.",
    "level-completion": "Level complete.",
    "level-guidance": "Follow the mission objective to complete this sector.",
    "hint-provided": "A puzzle hint is available.",
    "contextual-tip": "Helpful dive tip available.",
    "hint-limit": "No hints remain for this dive.",
    "connection-combo": "Consecutive connection combo.",
    "barrier-warning": "Tidal gate closed. Wait for the opening.",
    "dive-failure": "Dive failed. Retry to reconfigure the network.",
    "achievement-unlocked": "Achievement unlocked.",
    "adaptive-support": "Adaptive support applied between dives.",
    "near-completion": "The reef network is nearly stable.",
    "discovery-found": "A reef discovery has been logged.",
    "mission-reward": "Optional mission reward earned.",
    "team-turn": "It is not this player's turn.",
    "team-result": "Cooperative result updated.",
    "team-message": "A teammate sent a quick message.",
  };
  const notificationTimeouts = new WeakMap();
  let lastScreen = game.state.currentScreen;
  let lastPressureState = null;
  let lastProgress = Math.floor(game.state.sterilizationProgress);
  let lastLevelId = game.state.currentLevel;
  let unlockedSignature = "";
  let cardSignature = "";
  let achievementSignature = "";
  let progressDashboardSignature = "";
  let dailyPresentationSignature = "";
  let journalResumesDive = false;
  let teamDashboardResumesDive = false;
  let lastDialogTrigger = null;
  let teamAchievementSignature = "";
  let previousMenuScreen = game.screens.MAIN_MENU;
  const dismissedRecommendations = new Set();
  const dismissedChallenges = new Set();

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
    const mode =
      ["COOP", "PRACTICE"].includes(game.state.activeMode)
        ? game.state.activeMode
        : game.state.selectedGameMode;
    const signature = `${mode}|${game.levels
      .map((level) => game.isLevelAvailable(level.id, mode))
      .join(",")}`;
    if (signature !== unlockedSignature) {
      unlockedSignature = signature;
      elements.levelSelect.replaceChildren();

      for (const level of game.levels) {
        const option = document.createElement("option");
        option.value = String(level.id);
        option.textContent = `${String(level.id).padStart(2, "0")} · ${level.name}`;
        option.disabled = !game.isLevelAvailable(level.id, mode);
        elements.levelSelect.append(option);
      }
    }

    const selectedLevel = String(game.state.currentLevel);
    if (elements.levelSelect.value !== selectedLevel) {
      elements.levelSelect.value = selectedLevel;
    }
    if (game.state.currentScreen === game.screens.LEVEL_SELECT) {
      const modeDetails = {
        CAMPAIGN: [
          "SELECT A DIVE SITE",
          "Choose an unlocked campaign sector. Your existing single-player progress is preserved.",
        ],
        COOP: [
          "CHOOSE TEAM SECTOR",
          "Choose a cooperative sector unlocked by your shared local team progress.",
        ],
        PRACTICE: [
          "PRACTICE ANY SECTOR",
          "All five puzzles are open. Practice does not save progression or performance.",
        ],
      }[game.state.selectedGameMode];
      setText(elements.levelSelectTitle, modeDetails[0]);
      setText(elements.levelSelectDescription, modeDetails[1]);
    }
  }

  function renderLevelCard(level) {
    const mode = game.state.selectedGameMode;
    const available = game.isLevelAvailable(level.id, mode);
    const completed =
      mode === "COOP"
        ? game.state.cooperativeProgress.completedLevels.includes(level.id)
        : mode === "CAMPAIGN" && game.state.completedLevels.includes(level.id);
    const locked = !available;
    const stars = game.getBestStars(level.id, mode);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "level-card";
    card.dataset.level = String(level.id);
    card.dataset.levelId = String(level.id);
    card.setAttribute("aria-disabled", String(locked));
    card.setAttribute(
      "aria-label",
      `Level ${level.id}, ${level.name}, ${locked ? "locked" : completed ? "completed" : "available"} in ${mode.toLowerCase()} mode, best rating ${stars} of 3 stars`,
    );

    const top = document.createElement("span");
    top.className = "level-card-top";

    const number = document.createElement("span");
    number.className = "level-card-number";
    number.textContent = `SECTOR ${String(level.id).padStart(2, "0")}`;

    const status = document.createElement("span");
    status.className = "level-card-status";
    const statusIcon = document.createElement("span");
    statusIcon.className = `level-status-icon ${
      locked ? "is-locked" : completed ? "is-completed" : "is-available"
    }`;
    statusIcon.setAttribute("aria-hidden", "true");
    const statusText = document.createElement("span");
    statusText.textContent = locked
      ? "LOCKED"
      : mode === "PRACTICE"
        ? "PRACTICE"
        : completed
          ? "COMPLETED"
          : "AVAILABLE";
    status.append(statusIcon, statusText);
    top.append(number, status);

    const title = document.createElement("span");
    title.className = "level-card-title";
    title.textContent = level.name.toUpperCase();

    const difficulty = document.createElement("span");
    difficulty.className = "level-card-difficulty";
    difficulty.textContent = level.difficulty;

    const description = document.createElement("span");
    description.className = "level-card-description";
    description.textContent = level.description;

    const objective = document.createElement("span");
    objective.className = "level-card-objective";
    objective.textContent = level.objective;

    const rating = document.createElement("span");
    rating.className = "level-card-rating";
    rating.setAttribute("aria-label", `Best rating: ${stars} of 3 stars`);
    const starGlyphs = document.createElement("span");
    starGlyphs.setAttribute("aria-hidden", "true");
    starGlyphs.textContent = `${"★".repeat(stars)}${"☆".repeat(3 - stars)}`;
    const starLabel = document.createElement("strong");
    starLabel.textContent = `${stars}/3 STARS`;
    rating.append(starGlyphs, starLabel);

    const bottom = document.createElement("span");
    bottom.className = "level-card-bottom";
    const action = document.createElement("span");
    action.className = "level-card-action";
    action.textContent = locked
      ? "DIVE SITE LOCKED"
      : mode === "PRACTICE"
        ? "PRACTICE SECTOR"
      : completed
        ? "REPLAY SECTOR"
        : "BEGIN DIVE";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = locked ? "• • •" : "→";
    bottom.append(action, arrow);

    if (mode === "CAMPAIGN" && !locked && game.getLevelReplayStatus) {
      const replay = game.getLevelReplayStatus(level.id);
      if (replay) {
        const missingLogs =
          (replay.discoveryMissing ? 1 : 0) + (replay.clueMissing ? 1 : 0);
        const replayBadge = document.createElement("span");
        replayBadge.className = "level-card-replay";
        replayBadge.textContent =
          missingLogs === 0 && replay.missingMissions === 0
            ? "ALL LOGS & MISSIONS COMPLETE"
            : `${replay.missingMissions} MISSION · ${missingLogs} LOG(S) OPEN`;
        card.append(top, title, difficulty, description, objective, rating, replayBadge, bottom);
        return card;
      }
    }

    card.append(top, title, difficulty, description, objective, rating, bottom);
    return card;
  }

  function updateLevelCards() {
    const signature = [
      game.state.selectedGameMode,
      game.state.unlockedLevels.join(","),
      game.state.completedLevels.join(","),
      game.state.cooperativeProgress.completedLevels.join(","),
      game.levels
        .map((level) =>
          game.getBestStars(level.id, game.state.selectedGameMode),
        )
        .join(","),
    ].join("|");
    if (signature === cardSignature) {
      return;
    }

    cardSignature = signature;
    elements.levelCards.replaceChildren(
      ...game.levels.map((level) => renderLevelCard(level)),
    );
  }

  function updateDailyChallenge() {
    const challenge = game.getDailyChallenge();
    const signature = [
      challenge.date,
      challenge.levelId,
      challenge.completed,
      challenge.challengeId,
      challenge.challengeCompleted,
      challenge.challengeRewardClaimed,
      challenge.layoutVariant,
      challenge.attempts,
      challenge.failures,
      challenge.hintsUsed,
      challenge.bestScore,
      challenge.bestStars,
    ].join("|");
    if (signature === dailyPresentationSignature) {
      return;
    }
    dailyPresentationSignature = signature;

    const dateLabel = new Date(
      `${challenge.date}T00:00:00.000Z`,
    ).toLocaleDateString(undefined, {
      timeZone: "UTC",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const status = challenge.completed ? "COMPLETED TODAY" : "NOT COMPLETED TODAY";
    setText(elements.dailyMenuStatus, `LEVEL ${String(challenge.levelId).padStart(2, "0")} · ${challenge.completed ? "COMPLETE" : "READY"}`);
    setText(elements.dailyChallengeDate, `${dateLabel.toUpperCase()} · UTC`);
    setText(elements.dailyChallengeStatus, status);
    setText(elements.dailyChallengeLevelName, challenge.levelName.toUpperCase());
    setText(elements.dailyChallengeDescription, challenge.description);
    setText(elements.dailyChallengeObjective, challenge.objective);
    setText(
      elements.dailyChallengeBonus,
      `${challenge.challengeTitle}: ${challenge.challengeObjective}`,
    );
    setText(
      elements.dailyChallengeLayout,
      `SEEDED LAYOUT · ${challenge.layoutVariant}`,
    );
    setText(
      elements.dailyChallengeRecord,
      `ATTEMPTS ${challenge.attempts} · FAILURES ${challenge.failures} · BEST SCORE ${challenge.bestScore} · BEST RATING ${challenge.bestStars}/3 STARS · BONUS ${challenge.challengeRewardClaimed ? "CLAIMED" : challenge.challengeCompleted ? "READY TO CLAIM" : "AVAILABLE"}`,
    );
    setText(
      elements.dailyChallengeStart,
      challenge.completed ? "REPLAY DAILY DIVE" : "START DAILY DIVE",
    );
    elements.dailyChallengeStart.setAttribute(
      "aria-label",
      `${challenge.completed ? "Replay" : "Start"} today's daily challenge: ${challenge.levelName}`,
    );
  }

  function updateProgressDashboard() {
    const statistics = game.state.statistics;
    const bestPerformanceSignature = Object.entries(
      statistics.bestPerformanceByLevel,
    )
      .map(
        ([levelId, performance]) =>
          `${levelId}:${performance.stars}:${performance.score}:${performance.timeRemaining}:${performance.hintsUsed}:${performance.difficultyMode}`,
      )
      .join(",");
    const levelAnalyticsSignature = JSON.stringify(
      statistics.performanceByLevel,
    );
    const summary = game.getPerformanceSummary();
    const progressSignature = [
      game.state.completedLevels.join(","),
      game.state.unlockedLevels.join(","),
      game.getBestScore(),
      game.state.achievements.join(","),
      statistics.totalLevelsCompleted,
      statistics.totalAttempts,
      statistics.totalSuccessfulConnections,
      statistics.totalHintsUsed,
      statistics.totalStarsEarned,
      statistics.failedAttempts,
      statistics.totalCompletionTime,
      statistics.totalPlaytime,
      statistics.totalRetries,
      statistics.totalLowHintCompletions,
      statistics.totalInvalidConnections,
      statistics.totalChallengesCompleted,
      game.state.discoveredObjects.join(","),
      game.state.completedSideMissions.join(","),
      game.state.cooperativeProgress.achievements.join(","),
      game.state.dailyChallengeCompletions,
      bestPerformanceSignature,
      levelAnalyticsSignature,
    ].join("|");
    if (progressSignature === progressDashboardSignature) {
      return;
    }
    progressDashboardSignature = progressSignature;

    const completedCount = game.state.completedLevels.length;
    const levelCount = game.levels.length;
    const completion = Math.round((completedCount / levelCount) * 100);
    const highestUnlockedId = Math.max(1, ...game.state.unlockedLevels);
    const highestUnlocked = game.levels.find(
      (level) => level.id === highestUnlockedId,
    );
    setText(elements.completedLevelCount, `${completedCount} / ${levelCount}`);
    setText(
      elements.highestUnlockedLevel,
      highestUnlocked
        ? `LEVEL ${String(highestUnlocked.id).padStart(2, "0")} · ${highestUnlocked.name.toUpperCase()}`
        : "LEVEL 01 · REEF AWAKENING",
    );
    setText(elements.progressBestScore, game.getBestScore());
    setText(elements.completionPercent, `${completion}%`);
    setText(elements.progressPercent, `${completion}%`);
    setText(
      elements.statTotalCompletions,
      statistics.totalLevelsCompleted,
    );
    setText(elements.statTotalAttempts, statistics.totalAttempts);
    setText(
      elements.statTotalConnections,
      statistics.totalSuccessfulConnections,
    );
    setText(elements.statTotalHints, statistics.totalHintsUsed);
    setText(elements.statTotalStars, statistics.totalStarsEarned);
    setText(
      elements.statDailyCompletions,
      game.state.dailyChallengeCompletions,
    );
    setText(
      elements.statAverageCompletionTime,
      formatTime(summary.averageCompletionTime),
    );
    setText(
      elements.statSuccessRate,
      `${Math.round(summary.successRate)}%`,
    );
    setText(elements.statFailedAttempts, summary.failedAttempts);
    setText(
      elements.statHintEfficiency,
      `${Math.round(summary.hintEfficiency)}%`,
    );
    setText(
      elements.statChallengeCompletions,
      summary.totalChallengesCompleted,
    );
    setText(
      elements.statInvalidConnections,
      statistics.totalInvalidConnections,
    );
    const analytics = game.getPlayerAnalytics?.();
    if (analytics) {
      setText(elements.statTotalPlaytime, formatTime(analytics.totalPlaytime));
      setText(elements.statTotalRetries, analytics.totalRetries);
      if (elements.statOptionalMissions) {
        setText(
          elements.statOptionalMissions,
          game.state.completedSideMissions.length,
        );
      }
      if (elements.statDiscoveryCompletion) {
        setText(
          elements.statDiscoveryCompletion,
          `${analytics.discoveriesFound} / ${analytics.totalDiscoveries}`,
        );
      }
      if (elements.statAchievementsEarned) {
        setText(
          elements.statAchievementsEarned,
          `${analytics.achievementsEarned} / ${analytics.totalAchievements}`,
        );
      }
      setText(
        elements.statCoopAchievements,
        `${analytics.cooperative.achievementsEarned} / ${analytics.cooperative.totalAchievements}`,
      );

      if (elements.analyticsBreakdown) {
        const bars = [
          ["CAMPAIGN", analytics.levelsCompleted, analytics.totalLevels],
          ["MISSIONS", analytics.totalMissionsCompleted, analytics.totalMissions],
          ["DISCOVERIES", analytics.discoveriesFound, analytics.totalDiscoveries],
          ["STARS", analytics.bestStars, analytics.totalStarsAvailable],
        ];
        elements.analyticsBreakdown.replaceChildren(
          ...bars.map(([label, value, max]) => {
            const pct = max > 0 ? Math.round((value / max) * 100) : 0;
            const row = document.createElement("div");
            row.className = "analytics-bar-row";
            const meta = document.createElement("span");
            meta.textContent = `${label} · ${value}/${max}`;
            const track = document.createElement("div");
            track.className = "analytics-bar-track";
            const fill = document.createElement("span");
            fill.style.width = `${pct}%`;
            track.append(fill);
            row.append(meta, track);
            return row;
          }),
        );
      }
    }
    if (elements.recommendationList && game.getPersonalizedRecommendations) {
      const recs = game.getPersonalizedRecommendations();
      elements.recommendationList.replaceChildren(
        ...recs.map((rec) => {
          const card = document.createElement("article");
          card.className = "recommendation-card";
          const copy = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = rec.title;
          const reason = document.createElement("p");
          reason.textContent = rec.reason;
          copy.append(title, reason);
          const actions = document.createElement("div");
          actions.className = "recommendation-actions";
          const goBtn = document.createElement("button");
          goBtn.type = "button";
          goBtn.className = "screen-button screen-button-primary";
          goBtn.dataset.action = "play-recommendation";
          goBtn.dataset.levelId = String(rec.levelId);
          goBtn.dataset.mode = rec.mode;
          goBtn.textContent = rec.actionLabel;
          const dismissBtn = document.createElement("button");
          dismissBtn.type = "button";
          dismissBtn.className = "screen-button";
          dismissBtn.dataset.action = "dismiss-recommendation";
          dismissBtn.dataset.recId = rec.id;
          dismissBtn.textContent = "DISMISS";
          actions.append(goBtn, dismissBtn);
          card.append(copy, actions);
          return card;
        }),
      );
    }
    if (elements.recommendedChallengeCard && game.getRecommendedChallenge) {
      const challenge = game.getRecommendedChallenge();
      elements.recommendedChallengeCard.hidden = !challenge;
      if (challenge) {
        setText(
          elements.recommendedChallengeMeta,
          `SUGGESTED CHALLENGE · ${String(challenge.difficulty).toUpperCase()}`,
        );
        setText(elements.recommendedChallengeTitle, challenge.title);
        setText(
          elements.recommendedChallengeReason,
          `${challenge.objective} ${challenge.reason}`,
        );
      }
    }
    setText(
      elements.statTotalPlaytime,
      formatTime(summary.totalPlaytime),
    );
    setText(
      elements.statTotalRetries,
      summary.totalRetries,
    );
    const campaignSummary = game.getCampaignSummary();
    setText(
      elements.statOptionalMissions,
      `${campaignSummary.sideMissionsCompleted}`,
    );
    setText(
      elements.statDiscoveryCompletion,
      `${campaignSummary.discoveriesFound} / ${campaignSummary.totalDiscoveries}`,
    );
    setText(
      elements.statAchievementsEarned,
      `${campaignSummary.achievements}`,
    );
    setText(
      elements.statCoopAchievements,
      `${game.state.cooperativeProgress.achievements.length}`,
    );
    renderIntelligentPanels(statistics, campaignSummary);
    elements.levelPerformanceCards.replaceChildren(
      ...game.levels.map((level) => renderLevelPerformance(level)),
    );
    elements.campaignProgressBar.setAttribute(
      "aria-valuenow",
      String(completion),
    );
    elements.campaignProgressFill.style.width = `${completion}%`;

    const earnedAchievements = new Set(game.state.achievements);
    const earnedCount = game.achievements.filter(({ id }) =>
      earnedAchievements.has(id),
    ).length;
    setText(
      elements.achievementCount,
      `${earnedCount} / ${game.achievements.length} EARNED`,
    );
    const signature = game.achievements
      .map(({ id }) => `${id}:${earnedAchievements.has(id)}`)
      .join("|");
    if (signature === achievementSignature) {
      return;
    }

    achievementSignature = signature;
    elements.achievementCards.replaceChildren(
      ...game.achievements.map((achievement) => {
        const earned = earnedAchievements.has(achievement.id);
        const card = document.createElement("article");
        card.className = `achievement-card${earned ? " is-earned" : ""}`;
        card.setAttribute(
          "aria-label",
          `${earned ? "Earned" : "Not yet earned"}: ${achievement.title}`,
        );
        const icon = document.createElement("span");
        icon.className = "achievement-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = earned ? "✓" : "◇";
        const copy = document.createElement("span");
        copy.className = "achievement-copy";
        const title = document.createElement("strong");
        title.textContent = achievement.title;
        const description = document.createElement("span");
        description.textContent = achievement.description;
        copy.append(title, description);
        const status = document.createElement("span");
        status.className = "achievement-status";
        status.textContent = earned ? "EARNED" : "LOCKED";
        card.append(icon, copy, status);
        return card;
      }),
    );
  }

  function createIntelligenceCard(title, reason, actionLabel, actionData, dismissKey, dismissedSet) {
    const card = document.createElement("article");
    card.className = "intelligence-card";
    if (dismissedSet.has(dismissKey)) {
      card.hidden = true;
      return card;
    }
    const heading = document.createElement("strong");
    heading.textContent = title;
    const copy = document.createElement("p");
    copy.textContent = reason;
    const actions = document.createElement("div");
    actions.className = "intelligence-actions";
    if (actionLabel) {
      const action = document.createElement("button");
      action.className = "screen-button screen-button-primary";
      action.type = "button";
      action.dataset.action = actionData;
      action.textContent = actionLabel;
      actions.append(action);
    }
    const dismiss = document.createElement("button");
    dismiss.className = "intelligence-dismiss";
    dismiss.type = "button";
    dismiss.textContent = "DISMISS";
    dismiss.setAttribute("aria-label", `Dismiss recommendation: ${title}`);
    dismiss.addEventListener("click", () => {
      dismissedSet.add(dismissKey);
      card.remove();
    });
    actions.append(dismiss);
    card.append(heading, copy, actions);
    return card;
  }

  function renderIntelligentPanels(statistics, campaignSummary) {
    const recommendations = [];
    const replayLevel = game.levels
      .filter((level) => game.state.completedLevels.includes(level.id))
      .map((level) => ({
        level,
        stars: statistics.bestPerformanceByLevel[level.id]?.stars || 0,
      }))
      .sort((a, b) => a.stars - b.stars)[0];
    if (replayLevel && replayLevel.stars < 3) {
      recommendations.push({
        key: `replay-${replayLevel.level.id}`,
        title: `IMPROVE LEVEL ${String(replayLevel.level.id).padStart(2, "0")}`,
        reason: `Your best is ${replayLevel.stars}/3 stars. A replay can raise its score and completion record.`,
        actionLabel: "REPLAY SECTOR",
        actionData: "open-level-select",
      });
    }
    if (campaignSummary.discoveriesFound < campaignSummary.totalDiscoveries) {
      recommendations.push({
        key: "explore-discoveries",
        title: "COMPLETE THE DISCOVERY JOURNAL",
        reason: `${campaignSummary.discoveriesFound} of ${campaignSummary.totalDiscoveries} reef discoveries are currently logged.`,
        actionLabel: "OPEN JOURNAL",
        actionData: "open-journal",
      });
    }
    if (campaignSummary.sideMissionsCompleted < game.levels.length) {
      recommendations.push({
        key: "side-missions",
        title: "TRY AN OPTIONAL MISSION",
        reason: `${campaignSummary.sideMissionsCompleted} optional missions are complete. Available side objectives offer extra rewards.`,
        actionLabel: "SELECT DIVE",
        actionData: "open-level-select",
      });
    }
    const nextLevel = game.levels.find(
      (level) => game.state.unlockedLevels.includes(level.id) &&
        !game.state.completedLevels.includes(level.id),
    );
    if (nextLevel) {
      recommendations.push({
        key: `practice-${nextLevel.id}`,
        title: `PRACTICE LEVEL ${String(nextLevel.id).padStart(2, "0")}`,
        reason: `${nextLevel.name} introduces mechanics you can rehearse before a campaign attempt.`,
        actionLabel: "OPEN LEVELS",
        actionData: "open-level-select",
      });
    }
    if (game.state.cooperativeProgress.completedChallenges.length < game.state.cooperativeProgress.totals.attempts) {
      recommendations.push({
        key: "co-op-challenge",
        title: "ATTEMPT A TEAM CHALLENGE",
        reason: "Local co-op has an available shared objective and keeps its progress separate.",
        actionLabel: "GAME MODES",
        actionData: "open-game-modes",
      });
    }
    if (recommendations.length === 0) {
      recommendations.push({
        key: "reef-master",
        title: "REEF NETWORK MASTERED",
        reason: "Campaign objectives are complete. Replay a sector to pursue a stronger personal best.",
        actionLabel: "OPEN LEVELS",
        actionData: "open-level-select",
      });
    }
    elements.recommendationCards.replaceChildren(
      ...recommendations.map((item) =>
        createIntelligenceCard(
          item.title,
          item.reason,
          item.actionLabel,
          item.actionData,
          item.key,
          dismissedRecommendations,
        ),
      ),
    );

    const daily = game.getDailyChallenge();
    const challengeCards = [
      createIntelligenceCard(
        daily.completed ? "DAILY DIVE REPLAY" : "TODAY'S DAILY CHALLENGE",
        daily.completed
          ? `${daily.levelName} is complete today. Replay it only if you want a better record.`
          : `${daily.levelName}: ${daily.objective}`,
        "OPEN DAILY DIVE",
        "open-daily-challenge",
        "daily-challenge",
        dismissedChallenges,
      ),
    ];
    const cooperative = game.getCooperativeDashboard();
    if (cooperative) {
      const challenge = cooperative.challenge;
      if (challenge && !challenge.completed) {
        challengeCards.push(
          createIntelligenceCard(
            `${challenge.title} // TEAM CHALLENGE`,
            `Suitable for unlocked sector ${game.state.currentLevel}. ${challenge.description}`,
            "CO-OP MODES",
            "open-game-modes",
            `coop-${challenge.id}`,
            dismissedChallenges,
          ),
        );
      }
    }
    elements.challengeSuggestionCards.replaceChildren(...challengeCards);
  }

  function renderLevelPerformance(level) {
    const performance =
      game.state.statistics.bestPerformanceByLevel[level.id] || null;
    const analytics = game.getLevelPerformance(level.id);
    const card = document.createElement("article");
    card.className = "level-performance-card";

    const title = document.createElement("strong");
    title.textContent = `LEVEL ${String(level.id).padStart(2, "0")} · ${level.name.toUpperCase()}`;
    card.append(title);

    const detail = document.createElement("span");
    if (performance) {
      const stars = `${"★".repeat(performance.stars)}${"☆".repeat(3 - performance.stars)}`;
      const time = level.timerEnabled
        ? ` · ${formatTime(performance.timeRemaining)} LEFT`
        : "";
      detail.textContent = `${stars} · SCORE ${performance.score} · ${performance.hintsUsed} HINTS · ${performance.difficultyMode}${time}`;
      detail.setAttribute(
        "aria-label",
        `${performance.stars} stars, score ${performance.score}, ${performance.hintsUsed} hints, ${performance.difficultyMode.toLowerCase()} difficulty${level.timerEnabled ? `, ${formatTime(performance.timeRemaining)} remaining` : ""}`,
      );
    } else {
      detail.textContent = "NO COMPLETION RECORDED";
    }
    card.append(detail);
    const metrics = document.createElement("span");
    const averageTime =
      analytics.completions > 0
        ? formatTime(analytics.totalCompletionTime / analytics.completions)
        : "--:--";
    const bestTime =
      analytics.bestCompletionTime === null
        ? "--:--"
        : formatTime(analytics.bestCompletionTime);
    const successRate =
      analytics.attempts > 0
        ? Math.round((analytics.completions / analytics.attempts) * 100)
        : 0;
    const lowHintRate =
      analytics.completions > 0
        ? Math.round((analytics.lowHintCompletions / analytics.completions) * 100)
        : 0;
    metrics.className = "level-performance-analytics";
    metrics.textContent = `ATTEMPTS ${analytics.attempts} · FAILURES ${analytics.failures} · SUCCESS ${successRate}% · AVG ${averageTime} · BEST ${bestTime} · LOW-HINT ${lowHintRate}%`;
    card.append(metrics);
    return card;
  }

  function updateLevelInfo(level) {
    if (!level) {
      return;
    }

    setText(elements.levelNumber, String(level.id).padStart(2, "0"));
    setText(elements.levelName, level.name);
    setText(elements.levelDifficulty, level.difficulty.toUpperCase());
    const modeLabel =
      game.state.activeMode === "COOP"
        ? `LOCAL CO-OP · ${game.state.activeDifficultyMode}`
        : game.state.activeMode === "PRACTICE"
          ? `PRACTICE · ${game.state.activeDifficultyMode}`
          : game.state.activeMode === "DAILY"
            ? `DAILY · ${game.state.activeDifficultyMode}`
            : game.state.activeDifficultyMode || game.state.difficultyMode;
    setText(
      elements.activeModeBadge,
      modeLabel,
    );
    const adaptiveAdjustments = [];
    if (game.state.activeAdaptiveTimerPercent > 0) {
      adaptiveAdjustments.push(`+${game.state.activeAdaptiveTimerPercent}% TIME`);
    }
    if (game.state.activeAdaptiveHintBonus > 0) {
      adaptiveAdjustments.push(`+${game.state.activeAdaptiveHintBonus} HINT`);
    }
    const showAdaptiveSupport =
      game.state.adaptiveDifficultyEnabled && adaptiveAdjustments.length > 0;
    elements.adaptiveSupportStatus.hidden = !showAdaptiveSupport;
    if (showAdaptiveSupport) {
      setText(
        elements.adaptiveSupportStatus,
        `ADAPTIVE SUPPORT · ${adaptiveAdjustments.join(" · ")}`,
      );
      elements.adaptiveSupportStatus.setAttribute(
        "aria-label",
        `Adaptive assistance: ${adaptiveAdjustments.join(" and ").toLowerCase()}. The selected difficulty remains ${game.state.activeDifficultyMode.toLowerCase()}.`,
      );
    }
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
      screen === game.screens.DAILY_COMPLETE ||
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
    const level = getCurrentLevel();
    const hasTimer =
      state.currentScreen === game.screens.PLAYING ||
      state.currentScreen === game.screens.PAUSED ||
      state.currentScreen === game.screens.GAME_OVER ||
      state.currentScreen === game.screens.LEVEL_COMPLETE ||
      state.currentScreen === game.screens.DAILY_COMPLETE ||
      state.currentScreen === game.screens.FINAL_VICTORY;
    const timerEnabled = Boolean(level?.timerEnabled);
    const showTimer = hasTimer && timerEnabled;
    const timer = Math.max(0, Number(state.timer) || 0);
    const severity = timer <= 10 ? "critical" : timer <= 30 ? "warning" : "normal";

    setText(elements.timerValue, showTimer ? formatTime(timer) : "--:--");
    setText(
      elements.timerStatus,
      state.currentScreen === game.screens.PAUSED
        ? timerEnabled
          ? "TIMER PAUSED"
          : "DIVE PAUSED"
        : state.currentScreen === game.screens.GAME_OVER
          ? state.networkStatus === "PRESSURE FAILURE"
            ? "PRESSURE FAILURE"
            : "TIME EXPIRED"
          : state.currentScreen === game.screens.LEVEL_COMPLETE ||
              state.currentScreen === game.screens.DAILY_COMPLETE ||
              state.currentScreen === game.screens.FINAL_VICTORY
            ? timerEnabled
              ? "TIME AT COMPLETION"
              : "NO TIME LIMIT"
          : showTimer
            ? "DIVE SYSTEM ACTIVE"
            : state.currentScreen === game.screens.PLAYING
              ? "NO TIME LIMIT"
            : "DIVE NOT STARTED",
    );
    elements.timerPanel.dataset.state =
      showTimer && state.currentScreen !== game.screens.GAME_OVER
        ? severity
        : "normal";
  }

  function updateScoreAndStatus() {
    const statusByScreen = {
      [game.screens.MAIN_MENU]: "READY",
      [game.screens.LEVEL_SELECT]: "READY",
      [game.screens.HOW_TO_PLAY]: "READY",
      [game.screens.DAILY_CHALLENGE]: "DAILY DIVE",
      [game.screens.SETTINGS]: "SETTINGS",
      [game.screens.PLAYING]: "ACTIVE",
      [game.screens.PAUSED]: "PAUSED",
      [game.screens.LEVEL_COMPLETE]: "COMPLETE",
      [game.screens.DAILY_COMPLETE]: "DAILY COMPLETE",
      [game.screens.GAME_OVER]:
        game.state.networkStatus === "PRESSURE FAILURE"
          ? "PRESSURE FAILURE"
          : "TIME EXPIRED",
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
      setText(elements.nodePosition, "—");
      setText(elements.nodeEnergy, "—");
      setText(elements.nodeConnection, "NO NODE SELECTED");
      setText(elements.nodeFlow, "STANDBY");
      setText(elements.nodeSelection, "NO NODE SELECTED");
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
      typeof selected === "object" && (selected.chargeType || selected.charge)
        ? selected.chargeType || selected.charge
        : node?.charge || "unknown";
    const energyLevel =
      typeof selected === "object" && Number.isFinite(selected.energyLevel)
        ? `${Math.round(selected.energyLevel * 100)}%`
        : "—";
    const position =
      typeof selected === "object" &&
      Number.isFinite(selected.x) &&
      Number.isFinite(selected.y)
        ? `${Math.round(selected.x)}, ${Math.round(selected.y)}`
        : "—";
    const selectionStatus =
      typeof selected === "string" || selected.selected === true
        ? "SELECTED"
        : "ACTIVE";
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
    setText(elements.nodePosition, position);
    setText(elements.nodeEnergy, energyLevel);
    setText(elements.nodeConnection, String(connectionStatus).toUpperCase());
    setText(elements.nodeFlow, String(energyFlow).toUpperCase());
    setText(elements.nodeSelection, selectionStatus);
  }

  function updateRailInfo() {
    const total = Math.max(0, game.state.totalRails);
    const active = Math.min(total, Math.max(0, game.state.activeConnections));
    setText(elements.railTotal, total);
    setText(elements.railActive, active);
    setText(elements.railInactive, total - active);
    setText(elements.connectionStart, game.state.connectionStartNodeId || "—");
    setText(
      elements.connectionDestination,
      game.state.connectionDestinationNodeId || "—",
    );
    setText(
      elements.networkStatus,
      String(game.state.networkStatus || "STANDBY").toUpperCase(),
    );
    setText(elements.missionObjective, getCurrentLevel()?.objective || "—");
    const challenge = game.state.activeChallenge;
    const challengeStatus = !challenge
      ? "—"
      : game.state.dailyChallenge.challengeRewardClaimed
        ? "BONUS CLAIMED"
        : game.state.dailyChallenge.challengeCompleted
          ? "BONUS COMPLETE"
          : game.state.dailyChallenge.completed
            ? "BONUS NOT MET"
            : "IN PROGRESS";
    setText(
      elements.optionalChallengeStatus,
      challenge ? `${challenge.title} · ${challengeStatus}` : "—",
    );
    setText(
      elements.chargeReserve,
      game.state.chargeReserve === null
        ? "—"
        : `${game.state.chargeReserve} / ${game.state.maxChargeReserve}`,
    );
    const barriers = game.getCurrentBarriers?.() || [];
    const openBarriers = barriers.filter((barrier) => barrier.open).length;
    setText(
      elements.barrierStatus,
      barriers.length === 0
        ? "NOT ACTIVE"
        : `${openBarriers}/${barriers.length} OPEN`,
    );
    setText(elements.comboStatus, `${game.state.comboCount}×`);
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
      [game.screens.DAILY_COMPLETE]: "REPLAY DAILY",
    };

    setText(
      elements.pauseButton,
      state.currentScreen === game.screens.GAME_OVER &&
        state.activeMode === "DAILY"
        ? "RETRY DAILY"
        : buttonLabels[state.currentScreen] || "START DIVE",
    );
    const hintStatus = game.getHintStatus();
    setText(
      elements.hintCount,
      `${hintStatus.remaining}/${hintStatus.limit}`,
    );
    elements.hintButton.disabled = state.currentScreen !== game.screens.PLAYING;
    elements.hintButton.setAttribute(
      "aria-label",
      `Request a hint. ${hintStatus.remaining} of ${hintStatus.limit} remaining.`,
    );
    elements.difficultyMode.value = state.difficultyMode;
    elements.adaptiveDifficultyToggle.setAttribute(
      "aria-pressed",
      String(state.adaptiveDifficultyEnabled),
    );
    setText(
      elements.adaptiveDifficultyToggle,
      state.adaptiveDifficultyEnabled ? "ADAPTIVE ON" : "ADAPTIVE OFF",
    );
    elements.soundButton.setAttribute(
      "aria-pressed",
      String(state.soundEnabled),
    );
    setText(elements.soundButton, state.soundEnabled ? "SOUND ON" : "SOUND OFF");
    elements.pauseOverlay.hidden =
      state.currentScreen !== game.screens.PAUSED ||
      elements.journalDialog.open ||
      elements.teamDashboardDialog.open;
    const level = getCurrentLevel();
    setText(
      elements.pauseLevelInfo,
      level
        ? `LEVEL ${String(level.id).padStart(2, "0")} · ${level.name.toUpperCase()} · ${state.activeDifficultyMode}`
        : "NO ACTIVE LEVEL",
    );

    for (const button of document.querySelectorAll("[data-sound-toggle]")) {
      const label = state.soundEnabled ? "SOUND ON" : "SOUND OFF";
      button.setAttribute("aria-pressed", String(state.soundEnabled));
      setText(button, label);
    }
    for (const button of document.querySelectorAll("[data-music-toggle]")) {
      const label = state.musicEnabled ? "MUSIC ON" : "MUSIC OFF";
      button.setAttribute("aria-pressed", String(state.musicEnabled));
      setText(button, label);
    }
    const volumePercent = Math.round(state.masterVolume * 100);
    if (elements.masterVolume.value !== String(volumePercent)) {
      elements.masterVolume.value = String(volumePercent);
    }
    if (elements.pauseMasterVolume.value !== String(volumePercent)) {
      elements.pauseMasterVolume.value = String(volumePercent);
    }
    setText(elements.masterVolumeValue, `${volumePercent}%`);
    setText(elements.pauseMasterVolumeValue, `${volumePercent}%`);
    if (elements.displayScale.value !== String(state.displayScale)) {
      elements.displayScale.value = String(state.displayScale);
    }
  }

  function updateCooperativeDashboard() {
    const isCooperative = game.state.activeMode === "COOP";
    elements.teamDashboardButton.hidden = !isCooperative;
    const showTurnBanner =
      isCooperative &&
      [game.screens.PLAYING, game.screens.PAUSED].includes(
        game.state.currentScreen,
      );
    elements.cooperativeStatusBanner.hidden = !showTurnBanner;
    if (!isCooperative) {
      return;
    }

    const summary = game.getCooperativeDashboard();
    const playerOne = summary.players[0];
    const playerTwo = summary.players[1];
    setText(
      elements.cooperativeTurnLabel,
      `PLAYER ${summary.currentPlayer}'S TURN · ${summary.currentPlayer === 1 ? "ARROWS + ENTER" : "WASD + F"}`,
    );
    setText(
      elements.cooperativeMissionProgress,
      summary.mission
        ? `${summary.mission.title} · ${summary.mission.progress}`
        : "TEAM MISSION UNAVAILABLE",
    );
    setText(
      elements.teamPlayerOneProgress,
      `${playerOne.connections} CONNECTIONS · ${playerOne.invalidConnections} ERRORS · ${playerOne.hintsUsed} HINTS`,
    );
    setText(
      elements.teamPlayerOneLifetime,
      `${playerOne.totalConnections} TOTAL CONNECTIONS`,
    );
    setText(
      elements.teamPlayerTwoProgress,
      `${playerTwo.connections} CONNECTIONS · ${playerTwo.invalidConnections} ERRORS · ${playerTwo.hintsUsed} HINTS`,
    );
    setText(
      elements.teamPlayerTwoLifetime,
      `${playerTwo.totalConnections} TOTAL CONNECTIONS`,
    );
    for (const card of elements.teamDashboardDialog.querySelectorAll(
      ".team-player-card",
    )) {
      card.classList.toggle(
        "is-active",
        Number(card.dataset.player) === summary.currentPlayer,
      );
    }
    setText(
      elements.teamMissionStatus,
      summary.mission
        ? `${summary.mission.title} · ${summary.mission.completed ? "COMPLETED" : summary.mission.progress}`
        : "No mission available",
    );
    setText(elements.teamScoreValue, summary.teamScore);
    setText(
      elements.teamDiscoveryCount,
      `${summary.discoveriesFound} / ${summary.totalDiscoveries}`,
    );
    setText(elements.teamChallengeCount, summary.challengesCompleted);
    setText(
      elements.teamChallengeStatus,
      summary.challenge
        ? `${summary.challenge.title} · ${summary.challenge.progress}`
        : "No challenge available",
    );
    setText(
      elements.teamSectorCount,
      `${summary.completedLevels} / ${summary.totalLevels}`,
    );

    const signature = summary.achievements
      .map(({ id, earned }) => `${id}:${earned}`)
      .join("|");
    if (signature !== teamAchievementSignature) {
      teamAchievementSignature = signature;
      elements.teamAchievementList.replaceChildren(
        ...summary.achievements.map((achievement) => {
          const item = document.createElement("li");
          item.classList.toggle("is-earned", achievement.earned);
          const copy = document.createElement("div");
          const title = document.createElement("strong");
          title.textContent = achievement.title;
          const description = document.createElement("div");
          description.textContent = achievement.description;
          copy.append(title, description);
          const status = document.createElement("span");
          status.textContent = achievement.earned ? "EARNED" : "LOCKED";
          item.append(copy, status);
          return item;
        }),
      );
    }
  }

  function updateStoryIntro() {
    const story = game.getStoryBriefing(game.state.currentLevel);
    if (!story) {
      return;
    }

    setText(
      elements.storyLevelLabel,
      `SECTOR ${String(story.id).padStart(2, "0")} // FIELD BRIEFING`,
    );
    setText(elements.storyIntroTitle, story.title);
    setText(elements.storyIntroText, story.intro);
    setText(elements.storyMainMissionTitle, story.mainMission.title);
    setText(
      elements.storyMainMissionDescription,
      story.mainMission.description,
    );
    setText(elements.storyMainMissionStatus, story.mainMission.status);
    elements.storyMainMissionStatus.dataset.status =
      story.mainMission.status.toLowerCase().replaceAll(" ", "-");
    const missions = document.createDocumentFragment();
    for (const mission of story.sideMissions) {
      const item = document.createElement("li");
      item.className = "mission-preview-item";
      const copy = document.createElement("span");
      copy.className = "mission-preview-copy";
      const title = document.createElement("strong");
      title.textContent = mission.title;
      const description = document.createElement("span");
      description.textContent = mission.description;
      copy.append(title, description);
      const reward = document.createElement("span");
      reward.className = "mission-preview-reward";
      reward.textContent = `+${mission.reward} SCORE`;
      item.append(copy, reward);
      missions.append(item);
    }
    elements.storySideMissionList.replaceChildren(missions);
  }

  function createJournalMission(title, description, status) {
    const item = document.createElement("li");
    item.className = "journal-mission";
    item.dataset.status = status.toLowerCase().replaceAll(" ", "-");
    const copy = document.createElement("span");
    copy.className = "journal-mission-copy";
    const missionTitle = document.createElement("strong");
    missionTitle.textContent = title;
    const missionDescription = document.createElement("span");
    missionDescription.textContent = description;
    copy.append(missionTitle, missionDescription);
    const state = document.createElement("span");
    state.className = "mission-state";
    state.textContent = status;
    item.append(copy, state);
    return item;
  }

  function renderJournalEntry(entry) {
    const article = document.createElement("article");
    article.className = "journal-entry";
    article.dataset.locked = String(!entry.unlocked);

    const header = document.createElement("header");
    header.className = "journal-entry-header";
    const sector = document.createElement("span");
    sector.className = "screen-eyebrow";
    sector.textContent = `SECTOR ${String(entry.id).padStart(2, "0")}`;
    const completion = document.createElement("span");
    completion.className = "journal-entry-status";
    completion.textContent = entry.completed
      ? "RESTORED"
      : entry.unlocked
        ? "SIGNAL OPEN"
        : "SEALED";
    header.append(sector, completion);
    const title = document.createElement("h3");
    title.textContent = entry.title;
    const story = document.createElement("p");
    story.className = "journal-story-text";
    story.textContent = entry.journalEntry;
    article.append(header, title, story);

    if (entry.completion) {
      const completionNote = document.createElement("p");
      completionNote.className = "journal-completion-note";
      completionNote.textContent = entry.completion;
      article.append(completionNote);
    }

    const missionHeading = document.createElement("h4");
    missionHeading.textContent = "MISSIONS";
    const missions = document.createElement("ul");
    missions.className = "journal-mission-list";
    missions.append(
      createJournalMission(
        entry.mainMission.title,
        entry.mainMission.description,
        entry.mainMission.status,
      ),
    );
    for (const mission of entry.sideMissions) {
      missions.append(
        createJournalMission(
          mission.title,
          `${mission.description} Reward: +${mission.reward} score.`,
          mission.status,
        ),
      );
    }
    missions.append(
      createJournalMission(
        `CO-OP · ${entry.cooperativeMission.title}`,
        `${entry.cooperativeMission.description} Team reward: +${entry.cooperativeMission.reward} score.`,
        entry.cooperativeMission.status,
      ),
      createJournalMission(
        `TEAM CHALLENGE · ${entry.cooperativeChallenge.title}`,
        `${entry.cooperativeChallenge.description} Team reward: +${entry.cooperativeChallenge.reward} score.`,
        entry.cooperativeChallenge.status,
      ),
    );

    const discovery = document.createElement("div");
    discovery.className = "journal-discovery";
    discovery.dataset.found = String(entry.discovery.found);
    const discoveryHeading = document.createElement("strong");
    discoveryHeading.textContent = entry.discovery.found
      ? `${entry.discovery.foundByTeam ? "TEAM " : ""}DISCOVERY LOGGED · ${entry.discovery.title}`
      : entry.unlocked
        ? "UNDISCOVERED SIGNAL"
        : "DISCOVERY SEALED";
    const discoveryDetail = document.createElement("p");
    discoveryDetail.textContent = entry.discovery.detail;
    discovery.append(discoveryHeading, discoveryDetail);

    const clue = document.createElement("div");
    clue.className = "journal-discovery journal-clue";
    clue.dataset.found = String(Boolean(entry.environmentalClue?.found));
    const clueHeading = document.createElement("strong");
    clueHeading.textContent = entry.environmentalClue?.found
      ? `REEF FEATURE LOGGED · ${entry.environmentalClue.title}`
      : entry.unlocked
        ? "UNEXAMINED REEF FEATURE"
        : "REEF FEATURE SEALED";
    const clueDetail = document.createElement("p");
    clueDetail.textContent = entry.environmentalClue?.detail || "";
    clue.append(clueHeading, clueDetail);
    article.append(missionHeading, missions, discovery, clue);
    return article;
  }

  function updateJournal() {
    const summary = game.getCampaignSummary();
    setText(
      elements.journalCampaignSummary,
      `${summary.levelsCompleted}/5 campaign sectors · ${summary.totalMissionsCompleted} campaign missions · ${summary.cooperativeMissionsCompleted}/5 team missions · ${summary.cooperativeChallengesCompleted}/5 team challenges · ${summary.discoveriesFound}/${summary.totalDiscoveries} campaign records · ${summary.cluesFound ?? 0}/${summary.totalClues ?? 5} reef features · ${summary.bestStars}/${summary.totalBestStars} best stars`,
    );
    const entries = game.getCampaignJournal().map(renderJournalEntry);
    elements.journalEntries.replaceChildren(...entries);
  }

  function openJournal() {
    if (elements.journalDialog.open) {
      return;
    }

    lastDialogTrigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    journalResumesDive =
      game.state.currentScreen === game.screens.PLAYING && game.pauseGame();
    updateJournal();
    elements.journalDialog.showModal();
  }

  function closeJournal() {
    if (!elements.journalDialog.open) {
      return;
    }

    const shouldResume = journalResumesDive;
    journalResumesDive = false;
    elements.journalDialog.close();
    if (shouldResume && game.state.currentScreen === game.screens.PAUSED) {
      game.resumeGame();
    }
    update();
  }

  function updateScreens() {
    const screen = game.state.currentScreen;
    const gameScreens = [
      game.screens.PLAYING,
      game.screens.PAUSED,
      game.screens.LEVEL_COMPLETE,
      game.screens.DAILY_COMPLETE,
      game.screens.GAME_OVER,
      game.screens.FINAL_VICTORY,
    ];

    elements.gameplayHud.hidden = !gameScreens.includes(screen);
    elements.mainMenuScreen.hidden = screen !== game.screens.MAIN_MENU;
    elements.gameModeScreen.hidden = screen !== game.screens.GAME_MODE_SELECT;
    elements.storyIntroScreen.hidden = screen !== game.screens.STORY_INTRO;
    elements.levelSelectScreen.hidden = screen !== game.screens.LEVEL_SELECT;
    elements.dailyChallengeScreen.hidden =
      screen !== game.screens.DAILY_CHALLENGE;
    elements.howToScreen.hidden = screen !== game.screens.HOW_TO_PLAY;
    elements.settingsScreen.hidden = screen !== game.screens.SETTINGS;
    elements.progressScreen.hidden = screen !== game.screens.PROGRESS;
    elements.creditsScreen.hidden = screen !== game.screens.CREDITS;
    updateResultOverlay(screen);
  }

  function updateResultOverlay(screen) {
    const isComplete = screen === game.screens.LEVEL_COMPLETE;
    const isDailyComplete = screen === game.screens.DAILY_COMPLETE;
    const isGameOver = screen === game.screens.GAME_OVER;
    const isVictory = screen === game.screens.FINAL_VICTORY;
    const isCooperative = game.state.activeMode === "COOP";
    const isPractice = game.state.activeMode === "PRACTICE";
    const isCampaignStoryResult =
      !isCooperative &&
      !isPractice &&
      (isComplete || isVictory);
    const isCooperativeResult =
      isCooperative && (isComplete || isVictory || isGameOver);
    const visible = isComplete || isDailyComplete || isGameOver || isVictory;
    const level = getCurrentLevel();
    elements.resultOverlay.hidden = !visible;
    elements.resultStoryTransition.hidden = !isCampaignStoryResult;
    elements.campaignFinalSummary.hidden = !isVictory || isCooperative;
    elements.cooperativeResultSummary.hidden = !isCooperativeResult;
    elements.resultReplay.hidden = !(isComplete || isVictory);
    const completionRecords = isCooperative
      ? game.state.cooperativeProgress.completedLevels
      : game.state.completedLevels;
    const allLevelsCompleted =
      isVictory &&
      game.levels.every((candidate) =>
        completionRecords.includes(candidate.id),
      );
    elements.resultCompletionStatus.hidden = !allLevelsCompleted;
    elements.missionStarRating.hidden = !(isComplete || isDailyComplete);
    if (isComplete || isDailyComplete) {
      const stars = Math.max(0, Math.min(3, game.state.earnedStars));
      setText(
        elements.missionStars,
        `${"★".repeat(stars)}${"☆".repeat(3 - stars)}`,
      );
      setText(elements.missionStarCount, `${stars} / 3 STARS`);
      elements.missionStarRating.setAttribute(
        "aria-label",
        `Earned ${stars} of 3 stars`,
      );
    }
    if (isVictory) {
      for (const indicator of elements.resultCompletionLevels) {
        const completed = completionRecords.includes(
          Number(indicator.dataset.completionLevel),
        );
        indicator.classList.toggle("is-complete", completed);
        indicator.setAttribute(
          "aria-label",
          `Level ${indicator.dataset.completionLevel} ${completed ? "completed" : "incomplete"}`,
        );
      }
    }
    if (!visible || !level) {
      return;
    }

    const story = isCampaignStoryResult
      ? game.getStoryBriefing(level.id)
      : null;
    if (isCampaignStoryResult) {
      setText(
        elements.resultStoryTransitionText,
        isVictory
          ? story.finalConclusion
          : `${story.completion} ${story.nextLead ? `Next signal: ${story.nextLead}` : ""}`.trim(),
      );
      const completedSideMissions = story.sideMissions.filter(
        (mission) => mission.completed,
      );
      setText(
        elements.resultSideMissionSummary,
        `${completedSideMissions.length}/${story.sideMissions.length} optional missions completed in this sector.`,
      );
    }
    if (isVictory && !isCooperative) {
      const summary = game.getCampaignSummary();
      setText(
        elements.campaignFinalSummaryText,
        `${summary.mainMissionsCompleted}/5 main missions · ${summary.sideMissionsCompleted}/10 optional missions · ${summary.discoveriesFound}/${summary.totalDiscoveries} discoveries · ${summary.bestStars}/${summary.totalBestStars} best stars · best dive score ${summary.bestScore} · ${summary.achievements} achievements`,
      );
      elements.campaignBestPerformance.replaceChildren(
        ...summary.bestPerformanceByLevel.map((performance) => {
          const item = document.createElement("li");
          const result = performance.stars
            ? `${performance.stars} ${performance.stars === 1 ? "star" : "stars"} · ${performance.score} pts · ${formatTime(performance.elapsedTime)}`
            : "No record";
          item.textContent = `${String(performance.levelId).padStart(2, "0")} · ${performance.name}: ${result}`;
          return item;
        }),
      );
    }

    if (isCooperativeResult) {
      const team = game.getCooperativeDashboard();
      const result = game.state.cooperativeRun?.result;
      const teamPlayers = result?.players || team.players;
      setText(
        elements.cooperativeResultMission,
        result
          ? `TEAM MISSION · ${result.mission.completed ? "COMPLETE" : "NOT MET"} · ${result.mission.title}${result.mission.rewardAwarded ? ` · +${result.mission.reward} POINTS` : ""}`
          : `TEAM MISSION · ${team.mission?.title || "UNAVAILABLE"} · ${team.mission?.progress || "IN PROGRESS"}`,
      );
      setText(
        elements.cooperativeResultChallenge,
        result
          ? `TEAM CHALLENGE · ${result.challenge.completed ? "COMPLETE" : "NOT MET"} · ${result.challenge.title}${result.challenge.rewardAwarded ? ` · +${result.challenge.reward} POINTS` : ""}`
          : `TEAM CHALLENGE · ${team.challenge?.title || "UNAVAILABLE"} · RETRY TO COMPLETE`,
      );
      setText(
        elements.cooperativeResultPlayers,
        `PLAYER 1 · ${teamPlayers[0].connections} CONNECTIONS · PLAYER 2 · ${teamPlayers[1].connections} CONNECTIONS · ${game.state.cooperativeRun?.invalidConnections || 0} TEAM ERRORS`,
      );
    }

    elements.resultOverlay.dataset.result = isVictory
      ? isCooperative
        ? "cooperative-victory"
        : "victory"
      : isGameOver
        ? "failure"
        : "complete";
    setText(elements.resultSigil, isVictory ? "★" : isGameOver ? "!" : "✓");
    setText(
      elements.resultKicker,
      isVictory
        ? isCooperative
          ? "TEAM REEF RESTORED"
          : "REEF NETWORK RESTORED"
        : isCooperative
          ? isGameOver
            ? "CO-OP DIVE // RETRY"
            : "LOCAL CO-OP // TEAM REPORT"
        : isPractice
          ? "PRACTICE DIVE // NO SAVE"
        : isDailyComplete
          ? "DAILY SYSTEM // COMPLETE"
        : isGameOver
          ? "DIVE REPORT // FAILED"
          : "DIVE REPORT // SUCCESS",
    );
    setText(
      elements.resultTitle,
      isVictory
        ? isCooperative
          ? "CO-OP VICTORY"
          : "FINAL VICTORY"
        : isCooperative
          ? isGameOver
            ? "TEAM DIVE FAILED"
            : "TEAM SECTOR COMPLETE"
        : isPractice
          ? "PRACTICE COMPLETE"
        : isDailyComplete
          ? "DAILY DIVE COMPLETE"
          : isGameOver
            ? "DIVE FAILED"
            : "SECTOR STABLE",
    );
    setText(
      elements.resultMessage,
      isVictory
        ? isCooperative
          ? "All five sectors are restored by your local team. Cooperative progress is saved separately from the campaign."
          : "All five sectors are restored. The reef network is stable, and the story reaches its conclusion."
        : isCooperative
          ? isGameOver
            ? "The shared dive failed. Retry together; your campaign progress remains untouched."
            : "The shared puzzle is complete. Team progress and rewards remain separate from the single-player campaign."
        : isPractice
          ? "Practice complete. This run did not change campaign or cooperative progress."
        : isDailyComplete
          ? game.state.activeChallengeResult?.completed
            ? `Today's seeded challenge is complete. ${game.state.activeChallengeResult.rewardAwarded ? `Bonus objective complete: ${game.state.activeChallengeResult.title} (+${game.state.activeChallengeResult.reward} points).` : "The bonus objective was already claimed today."} Campaign unlocks remain unchanged.`
            : game.state.dailyChallenge.challengeRewardClaimed
              ? "Today's seeded challenge is complete. The bonus reward was already claimed; replay remains available. Campaign unlocks remain unchanged."
              : `Today's seeded challenge is complete, but its optional bonus remains available on replay: ${game.state.activeChallenge?.objective || ""} Campaign unlocks remain unchanged.`
        : isGameOver
          ? game.state.networkStatus === "PRESSURE FAILURE"
            ? `Pressure exceeded safe limits. Reconfigure the network and retry.${game.state.activeMode === "DAILY" ? " Today's challenge remains available." : ""}`
            : `Time expired before sterilization finished. Reconfigure the network and retry.${game.state.activeMode === "DAILY" ? " Today's challenge remains available." : ""}`
          : `${level.name} complete. Sector ${String(level.id + 1).padStart(2, "0")} is now unlocked.`,
    );
    setText(elements.resultScore, Math.floor(game.state.score));
    if (elements.resultFeedbackLine) {
      const feedback = game.state.lastResultFeedback || "";
      elements.resultFeedbackLine.hidden = !feedback;
      setText(elements.resultFeedbackLine, feedback);
    }
    setText(
      elements.resultPrimary,
      isComplete
          ? isCooperative
            ? "NEXT TEAM SECTOR"
            : isPractice
              ? level.id < game.levels.length
                ? "NEXT PRACTICE SECTOR"
                : "REPLAY PRACTICE"
            : "NEXT SECTOR"
        : isVictory
            ? isCooperative
              ? "RESTART CO-OP"
              : "RESTART GAME"
          : isDailyComplete
            ? "REPLAY DAILY DIVE"
            : isGameOver && game.state.activeMode === "DAILY"
              ? "RETRY DAILY DIVE"
              : "RETRY SECTOR",
    );
    setText(
      elements.resultReplay,
      isCooperative
        ? "REPLAY TEAM SECTOR"
        : isPractice
          ? "REPLAY PRACTICE"
          : isVictory
            ? "REPLAY FINAL SECTOR"
            : "REPLAY SECTOR",
    );
  }

  function updateScreenNotifications() {
    const screen = game.state.currentScreen;
    if (
      screen !== lastScreen &&
      (screen === game.screens.LEVEL_COMPLETE ||
        screen === game.screens.FINAL_VICTORY ||
        screen === game.screens.DAILY_COMPLETE)
    ) {
      const level = getCurrentLevel();
      notify(
        "level-completion",
        screen === game.screens.FINAL_VICTORY
          ? game.state.activeMode === "COOP"
            ? "All five co-op sectors are stable. Team victory!"
            : "All five reef sectors are stable. Final victory!"
          : screen === game.screens.DAILY_COMPLETE
            ? "Daily challenge complete. Your campaign progress is unchanged."
          : game.state.activeMode === "COOP"
            ? `${level.name} complete. Team progress is saved separately.`
          : game.state.activeMode === "PRACTICE"
            ? `${level.name} practice complete. No progression was saved.`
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
    if (type === "team-message" || type === "contextual-tip") {
      const copy = document.createElement("span");
      copy.textContent = message || notificationDefaults[type];
      const dismiss = document.createElement("button");
      dismiss.type = "button";
      dismiss.className = "team-message-dismiss";
      dismiss.setAttribute("aria-label", "Dismiss quick message");
      dismiss.textContent = "×";
      notification.append(copy, dismiss);
    } else {
      notification.textContent = message || notificationDefaults[type];
    }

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

  function startFirstAvailableLevel() {
    const level =
      game.levels.find(
        (candidate) =>
          game.state.unlockedLevels.includes(candidate.id) &&
          !game.state.completedLevels.includes(candidate.id),
      ) ||
      game.levels.find((candidate) =>
        game.state.unlockedLevels.includes(candidate.id),
      );
    if (level) {
      game.startLevel(level.id);
    }
  }

  function navigateTo(screen) {
    if (screen === game.screens.SETTINGS) {
      previousMenuScreen = game.state.currentScreen;
    }
    game.showScreen(screen);
  }

  function navigateBack() {
    const target =
      game.state.currentScreen === game.screens.SETTINGS
        ? previousMenuScreen
        : game.screens.MAIN_MENU;
    game.showScreen(target);
  }

  function openTeamDashboard() {
    if (
      game.state.activeMode !== "COOP" ||
      elements.teamDashboardDialog.open
    ) {
      return;
    }

    teamDashboardResumesDive =
      game.state.currentScreen === game.screens.PLAYING &&
      game.pauseGame();
    lastDialogTrigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    elements.teamDashboardDialog.showModal();
    update();
  }

  function closeTeamDashboard() {
    if (elements.teamDashboardDialog.open) {
      elements.teamDashboardDialog.close();
    }
  }

  function handleAction(action, button) {
    switch (action) {
      case "play-game":
        startFirstAvailableLevel();
        break;
      case "open-level-select":
        navigateTo(game.screens.LEVEL_SELECT);
        break;
      case "open-game-modes":
        navigateTo(game.screens.GAME_MODE_SELECT);
        break;
      case "select-game-mode":
        if (game.selectGameMode(button.dataset.mode)) {
          cardSignature = "";
        }
        break;
      case "open-daily-challenge":
        navigateTo(game.screens.DAILY_CHALLENGE);
        break;
      case "open-how-to":
        navigateTo(game.screens.HOW_TO_PLAY);
        break;
      case "open-settings":
        navigateTo(game.screens.SETTINGS);
        break;
      case "open-progress":
        navigateTo(game.screens.PROGRESS);
        break;
      case "open-journal":
        openJournal();
        break;
      case "open-team-dashboard":
        openTeamDashboard();
        break;
      case "close-team-dashboard":
        closeTeamDashboard();
        break;
      case "send-team-message":
        if (game.sendTeamMessage(button.dataset.messageId)) {
          setText(
            elements.teamMessageStatus,
            `Sent: ${button.textContent.trim()}`,
          );
        }
        break;
      case "open-credits":
        navigateTo(game.screens.CREDITS);
        break;
      case "begin-story":
      case "skip-story":
        game.continueStory();
        break;
      case "cancel-story":
        game.cancelStoryIntro();
        break;
      case "close-journal":
        closeJournal();
        break;
      case "back":
        navigateBack();
        break;
      case "game-toggle":
        if (game.state.currentScreen === game.screens.PLAYING) {
          game.pauseGame();
        } else if (game.state.currentScreen === game.screens.PAUSED) {
          game.resumeGame();
        } else if (game.state.currentScreen === game.screens.DAILY_COMPLETE) {
          game.startDailyChallenge();
        } else if (
          game.state.currentScreen === game.screens.GAME_OVER &&
          game.state.activeMode === "DAILY"
        ) {
          game.startDailyChallenge();
        } else if (game.state.currentScreen === game.screens.LEVEL_COMPLETE) {
          if (game.state.activeMode === "COOP") {
            game.startLevel(game.state.currentLevel + 1, "COOP");
          } else if (game.state.activeMode === "PRACTICE") {
            game.startLevel(
              Math.min(game.state.currentLevel + 1, game.levels.length),
              "PRACTICE",
            );
          } else {
            game.startLevel(game.state.currentLevel + 1);
          }
        } else if (game.state.currentScreen === game.screens.FINAL_VICTORY) {
          game.startLevel(
            1,
            game.state.activeMode === "COOP" ? "COOP" : "CAMPAIGN",
          );
        } else if (game.state.currentScreen === game.screens.GAME_OVER) {
          game.resetLevel();
        } else {
          game.startLevel(game.state.currentLevel);
        }
        break;
      case "continue-result":
        if (game.state.currentScreen === game.screens.LEVEL_COMPLETE) {
          if (game.state.activeMode === "COOP") {
            game.startLevel(game.state.currentLevel + 1, "COOP");
          } else if (game.state.activeMode === "PRACTICE") {
            game.startLevel(
              Math.min(game.state.currentLevel + 1, game.levels.length),
              "PRACTICE",
            );
          } else {
            game.startLevel(game.state.currentLevel + 1);
          }
        } else if (game.state.currentScreen === game.screens.DAILY_COMPLETE) {
          game.startDailyChallenge();
        } else if (
          game.state.currentScreen === game.screens.GAME_OVER &&
          game.state.activeMode === "DAILY"
        ) {
          game.startDailyChallenge();
        } else if (game.state.currentScreen === game.screens.GAME_OVER) {
          game.resetLevel();
        } else if (game.state.currentScreen === game.screens.FINAL_VICTORY) {
          game.startLevel(
            1,
            game.state.activeMode === "COOP" ? "COOP" : "CAMPAIGN",
          );
        } else {
          game.startLevel(game.state.currentLevel);
        }
        break;
      case "replay-result":
        if (game.state.activeMode === "DAILY") {
          game.startDailyChallenge();
        } else {
          game.resetLevel();
        }
        break;
      case "resume-game":
        game.resumeGame();
        break;
      case "restart-level":
        game.resetLevel();
        break;
      case "hint-game":
        game.requestHint();
        break;
      case "start-daily-challenge":
        game.startDailyChallenge();
        break;
      case "play-recommendation": {
        const levelId = Number(button.dataset.levelId);
        const mode = button.dataset.mode || "CAMPAIGN";
        game.startLevel(levelId, mode);
        break;
      }
      case "dismiss-recommendation":
        game.dismissRecommendation?.(button.dataset.recId);
        break;
      case "start-recommended-challenge":
        game.startRecommendedChallenge?.();
        break;
      case "return-menu":
        game.returnToMenu();
        break;
      case "toggle-sound":
        game.setSoundEnabled(!game.state.soundEnabled);
        break;
      case "toggle-music":
        game.setMusicEnabled(!game.state.musicEnabled);
        break;
      case "toggle-adaptive":
        game.setAdaptiveDifficultyEnabled(
          !game.state.adaptiveDifficultyEnabled,
        );
        break;
      case "confirm-reset":
        if (!elements.resetDialog.open) {
          elements.resetDialog.showModal();
        }
        break;
      case "cancel-reset":
        elements.resetDialog.close();
        break;
      case "reset-progress":
        game.resetProgress();
        cardSignature = "";
        achievementSignature = "";
        previousMenuScreen = game.screens.MAIN_MENU;
        elements.resetDialog.close();
        break;
      case "select-level": {
        const levelId = Number(button.dataset.levelId);
        const mode = game.state.selectedGameMode;
        if (!game.isLevelAvailable(levelId, mode)) {
          const level = game.levels.find((candidate) => candidate.id === levelId);
          notify(
            "invalid-movement",
            mode === "COOP"
              ? `Complete the previous team sector before entering ${level.name}.`
              : `Complete the previous campaign sector before entering ${level.name}.`,
          );
        } else {
          game.startLevel(levelId, mode);
        }
        break;
      }
      default:
        break;
    }
  }

  document.querySelector(".game-hud").addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (button) {
      game.activateAudio();
      game.playAudioCue("ui");
      handleAction(button.dataset.action, button);
    }
  });

  elements.journalDialog.addEventListener("close", () => {
    const resumed =
      journalResumesDive && game.state.currentScreen === game.screens.PAUSED;
    if (resumed) {
      game.resumeGame();
    }
    journalResumesDive = false;
    update();
    if (!resumed && lastDialogTrigger?.isConnected) {
      lastDialogTrigger.focus({ preventScroll: true });
    }
    lastDialogTrigger = null;
  });

  elements.teamDashboardDialog.addEventListener("close", () => {
    const resumed =
      teamDashboardResumesDive &&
      game.state.currentScreen === game.screens.PAUSED;
    if (resumed) {
      game.resumeGame();
    }
    teamDashboardResumesDive = false;
    update();
    if (!resumed && lastDialogTrigger?.isConnected) {
      lastDialogTrigger.focus({ preventScroll: true });
    }
    lastDialogTrigger = null;
  });

  elements.notifications.addEventListener("click", (event) => {
    const dismiss = event.target.closest(".team-message-dismiss");
    const notification = dismiss?.closest(".game-notification");
    if (!notification) {
      return;
    }
    window.clearTimeout(notificationTimeouts.get(notification));
    notification.classList.remove("is-visible");
    window.setTimeout(() => notification.remove(), 240);
  });

  elements.levelCards.addEventListener("click", (event) => {
    const card = event.target.closest(".level-card");
    if (card) {
      game.activateAudio();
      game.playAudioCue("ui");
      handleAction("select-level", card);
    }
  });

  elements.levelSelect.addEventListener("change", () => {
    game.activateAudio();
    game.playAudioCue("ui");
    const levelId = Number(elements.levelSelect.value);
    const mode = ["COOP", "PRACTICE"].includes(game.state.activeMode)
      ? game.state.activeMode
      : "CAMPAIGN";
    if (!game.startLevel(levelId, mode)) {
      elements.levelSelect.value = String(game.state.currentLevel);
    }
  });

  elements.masterVolume.addEventListener("input", () => {
    game.activateAudio();
    game.setMasterVolume(Number(elements.masterVolume.value) / 100, false);
  });
  elements.masterVolume.addEventListener("change", () => {
    game.setMasterVolume(Number(elements.masterVolume.value) / 100);
  });
  elements.pauseMasterVolume.addEventListener("input", () => {
    game.activateAudio();
    game.setMasterVolume(Number(elements.pauseMasterVolume.value) / 100, false);
  });
  elements.pauseMasterVolume.addEventListener("change", () => {
    game.setMasterVolume(Number(elements.pauseMasterVolume.value) / 100);
  });
  elements.displayScale.addEventListener("change", () => {
    game.activateAudio();
    game.playAudioCue("ui");
    game.setDisplayScale(elements.displayScale.value);
  });
  elements.difficultyMode.addEventListener("change", () => {
    game.activateAudio();
    game.playAudioCue("ui");
    game.setDifficultyMode(elements.difficultyMode.value);
  });
  elements.pauseOverlay.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") {
      return;
    }

    const focusable = [
      ...elements.pauseOverlay.querySelectorAll(
        "button:not(:disabled), input:not(:disabled)",
      ),
    ];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (!first || !last) {
      return;
    }
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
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
    updateRailInfo();
    updateControls();
    updateCooperativeDashboard();
    updateDailyChallenge();
    updateScreenNotifications();
    updateLevelCards();
    updateProgressDashboard();
    updateStoryIntro();
    updateScreens();
  }

  window.reefHud = { update, notify };
  update();
})();

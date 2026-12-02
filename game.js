(() => {
  "use strict";

  const WIDTH = 1280;
  const HEIGHT = 720;
  const MAX_DELTA_TIME = 0.05;
  const PARTICLE_COUNT = 72;
  const canvas = document.getElementById("gameCanvas");

  let context;
  let previousFrameTime = 0;
  let elapsedTime = 0;
  let particles = [];

  function initializeGame() {
    try {
      if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error('Canvas element with ID "gameCanvas" was not found.');
      }

      context = canvas.getContext("2d");
      if (!context) {
        throw new Error("A 2D Canvas rendering context is not available.");
      }

      particles = createParticles();
      requestAnimationFrame(gameLoop);
    } catch (error) {
      console.error("Game initialization failed:", error);
      displayError(error);
    }
  }

  function update(deltaTime) {
    const frameTime = Math.min(deltaTime, MAX_DELTA_TIME);
    elapsedTime += frameTime;

    for (const particle of particles) {
      particle.y -= particle.speed * frameTime;
      particle.x += Math.sin(elapsedTime * particle.drift + particle.phase) *
        particle.driftStrength *
        frameTime;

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
  }

  function render() {
    drawOceanBackground();
    drawLightRays();
    drawDistantReef();
    drawReefShelves();
    drawSeaPlants();
    drawCoralFormations();
    drawParticles();
    drawTitle();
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

  function drawOceanBackground() {
    const background = context.createLinearGradient(0, 0, 0, HEIGHT);
    background.addColorStop(0, "#06132d");
    background.addColorStop(0.35, "#082b48");
    background.addColorStop(0.72, "#075064");
    background.addColorStop(1, "#031b31");
    context.fillStyle = background;
    context.fillRect(0, 0, WIDTH, HEIGHT);

    const deepGlow = context.createRadialGradient(640, 320, 30, 640, 360, 690);
    deepGlow.addColorStop(0, "rgba(12, 104, 126, 0.2)");
    deepGlow.addColorStop(0.55, "rgba(5, 47, 76, 0.08)");
    deepGlow.addColorStop(1, "rgba(1, 8, 24, 0.58)");
    context.fillStyle = deepGlow;
    context.fillRect(0, 0, WIDTH, HEIGHT);

    drawWaterBands();
  }

  function drawWaterBands() {
    context.save();
    for (let i = 0; i < 5; i += 1) {
      const y = 110 + i * 112;
      const alpha = 0.025 + (Math.sin(elapsedTime * 0.35 + i) + 1) * 0.012;
      const band = context.createLinearGradient(0, y, 0, y + 90);
      band.addColorStop(0, "rgba(65, 217, 231, 0)");
      band.addColorStop(0.5, `rgba(65, 217, 231, ${alpha})`);
      band.addColorStop(1, "rgba(65, 217, 231, 0)");
      context.fillStyle = band;
      context.fillRect(0, y, WIDTH, 90);
    }
    context.restore();
  }

  function drawLightRays() {
    const rays = [
      { origin: 235, spread: 105, length: 590, phase: 0.2, alpha: 0.09 },
      { origin: 510, spread: 88, length: 500, phase: 1.6, alpha: 0.07 },
      { origin: 790, spread: 120, length: 560, phase: 2.8, alpha: 0.08 },
      { origin: 1080, spread: 100, length: 510, phase: 4.1, alpha: 0.07 },
    ];

    context.save();
    for (const ray of rays) {
      const sway = Math.sin(elapsedTime * 0.22 + ray.phase) * 24;
      const startX = ray.origin + sway;
      const endX = startX + Math.sin(elapsedTime * 0.15 + ray.phase) * 60;
      const rayGradient = context.createLinearGradient(startX, 0, endX, ray.length);
      rayGradient.addColorStop(0, `rgba(137, 251, 255, ${ray.alpha})`);
      rayGradient.addColorStop(0.65, "rgba(89, 222, 237, 0.025)");
      rayGradient.addColorStop(1, "rgba(64, 203, 222, 0)");

      context.beginPath();
      context.moveTo(startX - 10, 0);
      context.lineTo(startX + 10, 0);
      context.lineTo(endX + ray.spread, ray.length);
      context.lineTo(endX - ray.spread, ray.length);
      context.closePath();
      context.fillStyle = rayGradient;
      context.fill();
    }
    context.restore();
  }

  function drawDistantReef() {
    context.save();
    context.globalAlpha = 0.42;
    context.fillStyle = "#06263d";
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

    drawSilhouettePlant(92, 544, 64, 3, 0.13);
    drawSilhouettePlant(1175, 534, 79, 4, 0.16);
    drawSilhouettePlant(282, 572, 42, 3, 0.12);
    drawSilhouettePlant(1030, 568, 48, 3, 0.12);
    context.restore();
  }

  function drawSilhouettePlant(x, baseY, height, fronds, alpha) {
    context.save();
    context.globalAlpha = alpha;
    context.strokeStyle = "#3e9c9b";
    context.lineWidth = 5;
    context.lineCap = "round";

    for (let i = 0; i < fronds; i += 1) {
      const baseX = x + (i - (fronds - 1) / 2) * 12;
      const sway = Math.sin(elapsedTime * 0.7 + i) * 8;
      context.beginPath();
      context.moveTo(baseX, baseY);
      context.quadraticCurveTo(baseX + sway - 8, baseY - height * 0.58, baseX + sway, baseY - height);
      context.stroke();
    }
    context.restore();
  }

  function drawReefShelves() {
    drawShelf(true);
    drawShelf(false);
    drawBottomSeabed();
  }

  function drawShelf(isLeft) {
    context.save();
    const shelfGradient = context.createLinearGradient(0, 510, 0, HEIGHT);
    shelfGradient.addColorStop(0, "#164e63");
    shelfGradient.addColorStop(0.24, "#10394f");
    shelfGradient.addColorStop(1, "#061a30");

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

  function drawSeaPlants() {
    drawKelp(47, 624, 126, 4, 0.15, "#3ce4d2");
    drawKelp(1230, 613, 144, 5, 0.18, "#47e9d8");
    drawKelp(270, 640, 77, 3, 0.12, "#51cbd7");
    drawKelp(1000, 635, 88, 3, 0.13, "#54d9d4");
  }

  function drawKelp(x, baseY, height, fronds, phase, color) {
    context.save();
    context.lineCap = "round";
    context.lineJoin = "round";
    for (let i = 0; i < fronds; i += 1) {
      const offset = (i - (fronds - 1) / 2) * 11;
      const sway = Math.sin(elapsedTime * 0.8 + phase + i * 0.65);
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

  function drawCoralFormations() {
    drawBranchingCoral(92, 584, 1.02, "#45f0e2", 0.8);
    drawBranchingCoral(197, 595, 0.68, "#a77aff", 2.1);
    drawFanCoral(314, 626, 0.76, "#38dfe0", 1.4);
    drawBranchingCoral(1184, 576, 1.08, "#56f3df", 2.8);
    drawBranchingCoral(1082, 597, 0.7, "#ba82ff", 0.3);
    drawFanCoral(963, 632, 0.82, "#47d9ec", 2.4);
    drawMushroomCoral(48, 617, 0.88, "#54f4e3", 1.1);
    drawMushroomCoral(1245, 608, 0.9, "#bc7cff", 2.7);
  }

  function drawBranchingCoral(x, baseY, scale, color, phase) {
    const pulse = 0.78 + (Math.sin(elapsedTime * 1.35 + phase) + 1) * 0.12;
    const branches = [
      [0, 0, -31, -42, -24, -98],
      [0, -20, 26, -48, 18, -83],
      [-17, -45, -49, -68, -54, -111],
      [12, -48, 48, -71, 51, -116],
      [-28, -73, -6, -93, -10, -129],
      [31, -77, 9, -99, 15, -137],
    ];

    context.save();
    context.translate(x, baseY);
    context.scale(scale, scale);
    context.lineCap = "round";
    context.lineJoin = "round";
    context.shadowColor = color;
    context.shadowBlur = 19 * pulse;
    context.strokeStyle = color;
    context.globalAlpha = 0.78;

    for (const [x1, y1, controlX, controlY, x2, y2] of branches) {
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
    const pulse = 0.72 + (Math.sin(elapsedTime * 1.1 + phase) + 1) * 0.14;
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
    const pulse = 0.8 + (Math.sin(elapsedTime * 1.55 + phase) + 1) * 0.12;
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

  function drawParticles() {
    context.save();
    for (const particle of particles) {
      const shimmer = 0.75 + Math.sin(elapsedTime * 1.8 + particle.phase) * 0.25;
      context.globalAlpha = particle.alpha * shimmer;
      context.fillStyle = "#c5ffff";
      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fill();
    }
    context.restore();
  }

  function drawTitle() {
    const titleGlow = context.createRadialGradient(640, 326, 35, 640, 326, 310);
    titleGlow.addColorStop(0, "rgba(3, 24, 48, 0.52)");
    titleGlow.addColorStop(0.64, "rgba(3, 24, 48, 0.24)");
    titleGlow.addColorStop(1, "rgba(3, 24, 48, 0)");
    context.fillStyle = titleGlow;
    context.fillRect(280, 205, 720, 245);

    context.textAlign = "center";
    context.textBaseline = "middle";

    context.fillStyle = "#b9fbff";
    context.font = "700 52px Arial, Helvetica, sans-serif";
    context.shadowColor = "rgba(70, 235, 246, 0.5)";
    context.shadowBlur = 18;
    context.fillText("BIOLUMINESCENT REEF", WIDTH / 2, HEIGHT / 2 - 32);

    context.shadowBlur = 0;
    context.fillStyle = "#69d9e8";
    context.font = "22px Arial, Helvetica, sans-serif";
    context.fillText("PROJECT INITIALIZED", WIDTH / 2, HEIGHT / 2 + 34);
    context.shadowBlur = 0;
  }

  function gameLoop(timestamp) {
    const deltaTime =
      previousFrameTime === 0 ? 0 : (timestamp - previousFrameTime) / 1000;
    previousFrameTime = timestamp;

    try {
      update(deltaTime);
      render();
      requestAnimationFrame(gameLoop);
    } catch (error) {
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

  initializeGame();
})();

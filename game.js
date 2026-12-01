(() => {
  "use strict";

  const WIDTH = 1280;
  const HEIGHT = 720;
  const canvas = document.getElementById("gameCanvas");

  let context;
  let previousFrameTime = 0;

  function initializeGame() {
    try {
      if (!(canvas instanceof HTMLCanvasElement)) {
        throw new Error('Canvas element with ID "gameCanvas" was not found.');
      }

      context = canvas.getContext("2d");
      if (!context) {
        throw new Error("A 2D Canvas rendering context is not available.");
      }

      requestAnimationFrame(gameLoop);
    } catch (error) {
      console.error("Game initialization failed:", error);
      displayError(error);
    }
  }

  function update(_deltaTime) {
    // Game state updates will be added in a later phase.
  }

  function render() {
    const background = context.createLinearGradient(0, 0, 0, HEIGHT);
    background.addColorStop(0, "#06142f");
    background.addColorStop(1, "#063451");

    context.fillStyle = background;
    context.fillRect(0, 0, WIDTH, HEIGHT);

    context.textAlign = "center";
    context.textBaseline = "middle";

    context.fillStyle = "#b9fbff";
    context.font = "700 52px Arial, Helvetica, sans-serif";
    context.fillText("BIOLUMINESCENT REEF", WIDTH / 2, HEIGHT / 2 - 32);

    context.fillStyle = "#69d9e8";
    context.font = "22px Arial, Helvetica, sans-serif";
    context.fillText("PROJECT INITIALIZED", WIDTH / 2, HEIGHT / 2 + 34);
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

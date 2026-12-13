import { awardGameScore } from "./game-score.js";

const signalCanvas = document.querySelector(".signal-canvas");
const signalStart = document.querySelector(".signal-start");

if (signalCanvas && signalStart) {
  const context = signalCanvas.getContext("2d");
  const scoreOutput = document.querySelector(".signal-score");
  const timeOutput = document.querySelector(".signal-time");
  const statusOutput = document.querySelector(".signal-status");
  const targetScore = 8;
  const roundDuration = 25_000;

  if (!context) {
    signalStart.disabled = true;
    statusOutput.textContent = "This browser cannot run the canvas game.";
    console.error("Signal Catch could not get a 2D canvas context.");
  } else {
    let width = 720;
    let height = 250;
    let player = { x: width / 2, y: height / 2 };
    let pointerTarget = { ...player };
    let signal = { x: width * 0.72, y: height * 0.38, radius: 8 };
    let score = 0;
    let deadline = 0;
    let lastFrame = 0;
    let lastSecond = -1;
    let frameId = 0;
    let playing = false;

    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), max);
    }

    function placeSignal() {
      let attempts = 0;
      do {
        signal.x = 24 + Math.random() * Math.max(0, width - 48);
        signal.y = 24 + Math.random() * Math.max(0, height - 48);
        attempts += 1;
      } while (
        attempts < 12 &&
        Math.hypot(signal.x - player.x, signal.y - player.y) < 70
      );
    }

    function draw(time = 0) {
      context.clearRect(0, 0, width, height);
      context.lineWidth = 1;
      context.strokeStyle = "rgba(173, 194, 151, 0.08)";
      for (let x = 18; x < width; x += 36) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = 18; y < height; y += 36) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      for (let index = 0; index < 24; index += 1) {
        const x = (index * 97 + 31) % width;
        const y = (index * 53 + 17) % height;
        const shimmer = 0.25 + (Math.sin(time * 0.0015 + index) + 1) * 0.2;
        context.fillStyle = `rgba(203, 242, 122, ${shimmer})`;
        context.fillRect(x, y, 2, 2);
      }

      const pulse = 1 + Math.sin(time * 0.006) * 0.18;
      context.beginPath();
      context.arc(signal.x, signal.y, signal.radius * pulse, 0, Math.PI * 2);
      context.strokeStyle = "rgba(203, 242, 122, 0.45)";
      context.lineWidth = 1;
      context.stroke();
      context.beginPath();
      context.arc(signal.x, signal.y, 3.5, 0, Math.PI * 2);
      context.fillStyle = "#cbf27a";
      context.shadowBlur = 18;
      context.shadowColor = "#cbf27a";
      context.fill();

      context.beginPath();
      context.arc(player.x, player.y, 13, 0, Math.PI * 2);
      context.strokeStyle = "rgba(203, 242, 122, 0.4)";
      context.lineWidth = 1;
      context.stroke();
      context.beginPath();
      context.arc(player.x, player.y, 5, 0, Math.PI * 2);
      context.fillStyle = "#f3f6ed";
      context.shadowBlur = 16;
      context.shadowColor = "#cbf27a";
      context.fill();
      context.shadowBlur = 0;
    }

    function endGame(won) {
      playing = false;
      window.cancelAnimationFrame(frameId);
      frameId = 0;
      signalStart.disabled = false;
      signalStart.querySelector(".signal-start-label").textContent = "Play again";
      timeOutput.textContent = won
        ? `${Math.max(0, Math.ceil((deadline - performance.now()) / 1000))}s`
        : "0s";
      if (won) awardGameScore(100, "Signal Catch bonus");
      statusOutput.textContent = won
        ? "All signals caught. +100 XP bonus!"
        : `Time's up. You caught ${score} of ${targetScore}.`;
      draw(performance.now());
    }

    function animate(now) {
      if (!playing) return;
      if (document.visibilityState === "hidden") {
        frameId = 0;
        return;
      }

      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      const secondsLeft = Math.max(0, Math.ceil((deadline - now) / 1000));
      if (secondsLeft === 0) {
        endGame(false);
        return;
      }

      player.x += (pointerTarget.x - player.x) * Math.min(1, delta * 12);
      player.y += (pointerTarget.y - player.y) * Math.min(1, delta * 12);

      if (Math.hypot(player.x - signal.x, player.y - signal.y) < 22) {
        score += 1;
        awardGameScore(25, "Signal Catch");
        scoreOutput.textContent = `${score} / ${targetScore}`;
        if (score >= targetScore) {
          endGame(true);
          return;
        }
        placeSignal();
        statusOutput.textContent = `${score} of ${targetScore} signals caught. Keep going!`;
      }

      if (secondsLeft !== lastSecond) {
        lastSecond = secondsLeft;
        timeOutput.textContent = `${secondsLeft}s`;
      }
      draw(now);

      frameId = window.requestAnimationFrame(animate);
    }

    function startGame() {
      score = 0;
      scoreOutput.textContent = `0 / ${targetScore}`;
      timeOutput.textContent = `${roundDuration / 1000}s`;
      statusOutput.textContent = "Collect the signals before the timer runs out.";
      player = { x: width / 2, y: height / 2 };
      pointerTarget = { ...player };
      placeSignal();
      deadline = performance.now() + roundDuration;
      lastFrame = 0;
      lastSecond = -1;
      playing = true;
      signalStart.disabled = true;
      signalStart.querySelector(".signal-start-label").textContent = "Playing…";
      signalCanvas.focus({ preventScroll: true });
      frameId = window.requestAnimationFrame(animate);
    }

    function setPointerTarget(event) {
      if (!playing) return;
      const bounds = signalCanvas.getBoundingClientRect();
      pointerTarget = {
        x: clamp(
          ((event.clientX - bounds.left) / bounds.width) * width,
          12,
          width - 12,
        ),
        y: clamp(
          ((event.clientY - bounds.top) / bounds.height) * height,
          12,
          height - 12,
        ),
      };
    }

    signalCanvas.addEventListener("pointerdown", (event) => {
      signalCanvas.focus({ preventScroll: true });
      if (signalCanvas.setPointerCapture) {
        signalCanvas.setPointerCapture(event.pointerId);
      }
      setPointerTarget(event);
    });
    signalCanvas.addEventListener("pointermove", setPointerTarget);
    signalCanvas.addEventListener("keydown", (event) => {
      if (!playing) return;
      const movement = 24;
      const next = { ...pointerTarget };
      if (event.key === "ArrowLeft") next.x -= movement;
      else if (event.key === "ArrowRight") next.x += movement;
      else if (event.key === "ArrowUp") next.y -= movement;
      else if (event.key === "ArrowDown") next.y += movement;
      else return;
      event.preventDefault();
      pointerTarget = {
        x: clamp(next.x, 12, width - 12),
        y: clamp(next.y, 12, height - 12),
      };
    });
    signalStart.addEventListener("click", startGame);

    const resizeObserver = new ResizeObserver(() => {
      const bounds = signalCanvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      signalCanvas.width = Math.round(width * pixelRatio);
      signalCanvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      player.x = clamp(player.x, 12, width - 12);
      player.y = clamp(player.y, 12, height - 12);
      pointerTarget.x = clamp(pointerTarget.x, 12, width - 12);
      pointerTarget.y = clamp(pointerTarget.y, 12, height - 12);
      signal.x = clamp(signal.x, 20, width - 20);
      signal.y = clamp(signal.y, 20, height - 20);
      draw(performance.now());
    });
    resizeObserver.observe(signalCanvas);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else if (playing && !frameId) {
        lastFrame = 0;
        frameId = window.requestAnimationFrame(animate);
      }
    });
  }
}

const reactionButton = document.querySelector(".reaction-button");

if (reactionButton) {
  const display = document.querySelector(".reaction-display");
  const prompt = document.querySelector(".reaction-prompt");
  const status = document.querySelector(".reaction-status");
  const bestOutput = document.querySelector(".reaction-best");
  const buttonLabel = reactionButton.querySelector(".reaction-button-label");
  let phase = "idle";
  let signalTimer = 0;
  let readyAt = 0;
  let best = Infinity;

  function showState(nextPhase) {
    phase = nextPhase;
    display.dataset.state = phase;
    reactionButton.dataset.state = phase;
  }

  reactionButton.addEventListener("click", () => {
    if (phase === "waiting") {
      window.clearTimeout(signalTimer);
      showState("result");
      prompt.textContent = "TOO SOON";
      buttonLabel.textContent = "Try again";
      status.textContent = "False start! Wait for green next time.";
      return;
    }

    if (phase === "ready") {
      const elapsed = Math.round(performance.now() - readyAt);
      const points = Math.max(25, 300 - Math.floor(elapsed / 2));
      awardGameScore(points, "Pulse Check");
      showState("result");
      prompt.textContent = `${elapsed} MS`;
      buttonLabel.textContent = "Try again";
      if (elapsed < best) {
        best = elapsed;
        bestOutput.textContent = `${best} ms`;
        status.textContent = `New personal best! +${points} XP.`;
      } else {
        status.textContent = `Reaction time: ${elapsed} ms. +${points} XP. Try to beat your best.`;
      }
      return;
    }

    showState("waiting");
    prompt.textContent = "HOLD…";
    buttonLabel.textContent = "Wait for green";
    status.textContent = "Hold steady. The signal will appear soon.";
    signalTimer = window.setTimeout(
      () => {
        showState("ready");
        prompt.textContent = "CLICK NOW";
        buttonLabel.textContent = "Click now!";
        status.textContent = "Green signal! Click as fast as you can.";
        readyAt = performance.now();
      },
      1200 + Math.random() * 2300,
    );
  });
}

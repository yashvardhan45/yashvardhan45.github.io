import { arenas } from "./arena-data.js";
import { awardGameScore, createSharedScoreBadge } from "./game-score.js";

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function scramble(term) {
  const letters = Array.from(term.toUpperCase());
  if (letters.length < 2) return letters;

  let shuffled = [...letters];
  for (let attempt = 0; attempt < 8; attempt += 1) {
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [
        shuffled[swapIndex],
        shuffled[index],
      ];
    }
    if (shuffled.join("") !== letters.join("")) break;
  }

  if (shuffled.join("") === letters.join("")) {
    shuffled.push(shuffled.shift());
  }
  return shuffled;
}

function normalize(value) {
  return value.toLocaleUpperCase().replace(/[^A-Z0-9]/g, "");
}

function mountArena(mount, arena, arenaIndex) {
  const root = createElement("section", "milestone-arena");
  root.dataset.state = "intro";
  root.setAttribute("aria-label", `${arena.label} signal scramble game`);

  const header = createElement("div", "milestone-header");
  const label = createElement("span", "milestone-label", arena.label);
  const checkpointCount = createElement(
    "span",
    "milestone-counter",
    `0 / ${arena.milestones.length} CHECKPOINTS`,
  );
  const progress = createElement("div", "milestone-progress");
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", `${arena.label} game progress`);
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", String(arena.milestones.length));
  progress.setAttribute("aria-valuenow", "0");
  const progressFill = createElement("span", "milestone-progress-fill");
  progress.append(progressFill);
  header.append(label, checkpointCount, progress);

  const hud = createElement("div", "arena-hud");
  const globalScoreBlock = createElement("div", "arena-stat arena-global-stat");
  globalScoreBlock.append(createSharedScoreBadge("ALL GAMES"));
  const scoreOutput = createElement("strong", "arena-score", "0000");
  const streakOutput = createElement("strong", "arena-streak", "×0");
  const energyOutput = createElement("strong", "arena-energy", "● ● ●");
  const scoreBlock = createElement("div", "arena-stat");
  scoreBlock.append(createElement("span", "", "SCORE"), scoreOutput);
  const streakBlock = createElement("div", "arena-stat");
  streakBlock.append(createElement("span", "", "STREAK"), streakOutput);
  const energyBlock = createElement("div", "arena-stat");
  energyBlock.append(createElement("span", "", "ENERGY"), energyOutput);
  hud.append(globalScoreBlock, scoreBlock, streakBlock, energyBlock);

  const instruction = createElement(
    "p",
    "milestone-instruction",
    `${arena.instruction} Decode each scrambled signal to unlock checkpoints and earn XP; misses cost energy.`,
  );
  const track = createElement("ol", "milestone-track");
  track.setAttribute("aria-label", `${arena.label} locked checkpoints`);
  const checkpointNodes = arena.milestones.map((milestone, index) => {
    const node = createElement("li", "milestone-node");
    const number = createElement(
      "span",
      "milestone-node-number",
      String(index + 1).padStart(2, "0"),
    );
    const title = createElement("span", "milestone-node-title", "LOCKED");
    node.append(number, title);
    track.append(node);
    return node;
  });

  const gamePanel = createElement("div", "arena-challenge");
  gamePanel.setAttribute("aria-label", "Current scramble challenge");
  const roundLabel = createElement(
    "span",
    "arena-round-label",
    "SIGNAL SCRAMBLE",
  );
  const clue = createElement("p", "arena-clue", "Start the run to receive your first signal.");
  const scrambledLetters = createElement("div", "scrambled-letters");
  scrambledLetters.setAttribute("aria-hidden", "true");
  const scrambleAnnouncement = createElement("span", "screen-reader-only", "");
  const form = createElement("form", "arena-answer-form");
  const answerLabel = createElement(
    "label",
    "screen-reader-only",
    `Decoded technical signal for ${arena.label}`,
  );
  const answerInput = createElement("input", "arena-answer-input");
  answerInput.type = "text";
  answerInput.autocomplete = "off";
  answerInput.autocapitalize = "characters";
  answerInput.spellcheck = false;
  answerInput.placeholder = "Type the decoded signal";
  answerInput.setAttribute("aria-describedby", `arena-feedback-${arenaIndex}`);
  const submit = createElement("button", "arena-action arena-submit", "Decode signal");
  submit.type = "submit";
  form.append(answerLabel, answerInput, submit);
  form.hidden = true;

  const feedback = createElement(
    "p",
    "arena-feedback",
    "Each decoded signal unlocks a technical checkpoint.",
  );
  feedback.id = `arena-feedback-${arenaIndex}`;
  feedback.setAttribute("role", "status");
  feedback.setAttribute("aria-live", "polite");
  feedback.setAttribute("aria-atomic", "true");
  const start = createElement("button", "arena-action arena-start", "Start arena");
  start.type = "button";
  const next = createElement("button", "arena-action arena-next", "Next checkpoint");
  next.type = "button";
  next.hidden = true;
  gamePanel.append(
    roundLabel,
    clue,
    scrambledLetters,
    scrambleAnnouncement,
    form,
    feedback,
    start,
    next,
  );

  const detail = createElement("div", "milestone-detail");
  detail.hidden = true;
  detail.setAttribute("aria-live", "polite");
  detail.setAttribute("aria-atomic", "true");

  const footer = createElement("div", "milestone-footer");
  const status = createElement("span", "milestone-status", "READY TO PLAY");
  const reset = createElement("button", "milestone-reset", "Replay arena");
  reset.type = "button";
  reset.hidden = true;
  footer.append(status, reset);
  root.append(header, hud, instruction, track, gamePanel, detail, footer);
  mount.replaceChildren(root);

  let currentIndex = 0;
  let completedCount = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let energy = 3;
  let roundSolved = false;

  function updateHud() {
    scoreOutput.textContent = String(score).padStart(4, "0");
    streakOutput.textContent = `×${streak}`;
    energyOutput.textContent = `${"● ".repeat(energy)}${"○ ".repeat(3 - energy)}`.trim();
    energyOutput.setAttribute("aria-label", `${energy} of 3 energy remaining`);
    checkpointCount.textContent = `${completedCount} / ${arena.milestones.length} CHECKPOINTS`;
    progress.setAttribute("aria-valuenow", String(completedCount));
    progressFill.style.width = `${(completedCount / arena.milestones.length) * 100}%`;

    checkpointNodes.forEach((node, index) => {
      const number = String(index + 1).padStart(2, "0");
      const title = node.children[1];
      node.classList.toggle("is-unlocked", index < completedCount);
      node.classList.toggle(
        "is-current",
        index === currentIndex && completedCount < arena.milestones.length,
      );
      node.setAttribute(
        "aria-label",
        index < completedCount
          ? `Checkpoint ${number}, ${arena.milestones[index].title}, unlocked`
          : index === currentIndex && completedCount < arena.milestones.length
            ? `Checkpoint ${number}, current signal`
            : `Checkpoint ${number}, locked`,
      );
      if (index < completedCount) {
        title.textContent = arena.milestones[index].title;
        node.setAttribute("aria-current", "false");
      } else if (index === currentIndex && completedCount < arena.milestones.length) {
        title.textContent = "ACTIVE SIGNAL";
        node.setAttribute("aria-current", "step");
      } else {
        title.textContent = "LOCKED";
        node.removeAttribute("aria-current");
      }
    });
  }

  function showTechnicalDetail(milestone, index) {
    detail.hidden = false;
    detail.replaceChildren(
      createElement(
        "span",
        "milestone-detail-index",
        `CHECKPOINT ${String(index + 1).padStart(2, "0")} / ${String(arena.milestones.length).padStart(2, "0")} UNLOCKED`,
      ),
      createElement("strong", "milestone-detail-title", milestone.title),
      createElement("p", "milestone-detail-copy", milestone.detail),
    );
  }

  function startRound() {
    if (root.dataset.state === "complete") {
      currentIndex = 0;
      completedCount = 0;
      score = 0;
      streak = 0;
      bestStreak = 0;
      energy = 3;
      updateHud();
      detail.hidden = true;
      reset.hidden = true;
    }

    root.dataset.state = "playing";
    roundSolved = false;
    const milestone = arena.milestones[currentIndex];
    const letters = scramble(milestone.term);
    roundLabel.textContent = `CHECKPOINT ${String(currentIndex + 1).padStart(2, "0")} / ${String(arena.milestones.length).padStart(2, "0")}`;
    clue.textContent = milestone.clue;
    scrambledLetters.replaceChildren(
      ...letters.map((letter) =>
        createElement("span", "scrambled-letter", letter),
      ),
    );
    scrambleAnnouncement.textContent = `Scrambled signal: ${letters.join(" ")}`;
    answerInput.value = "";
    answerInput.disabled = false;
    submit.disabled = false;
    form.hidden = false;
    start.hidden = true;
    next.hidden = true;
    feedback.textContent = "Decode the signal; wrong answers cost one energy.";
    status.textContent = "SIGNAL ACTIVE";
    updateHud();
    answerInput.focus();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (roundSolved || root.dataset.state !== "playing") return;

    const milestone = arena.milestones[currentIndex];
    const answer = normalize(answerInput.value);
    if (!answer) {
      feedback.textContent = "Type a signal before submitting your decode.";
      answerInput.focus();
      return;
    }

    if (answer !== normalize(milestone.term)) {
      energy -= 1;
      streak = 0;
      if (energy <= 0) {
        energy = 3;
        feedback.textContent = `Energy recharged and streak reset; no checkpoint lost. Hint: it starts with “${Array.from(milestone.term)[0]}”. Try the same signal again.`;
      } else {
        feedback.textContent = `Not decoded. Energy -1. Hint: it starts with “${Array.from(milestone.term)[0]}”. Try again.`;
      }
      updateHud();
      answerInput.select();
      return;
    }

    roundSolved = true;
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
    const points = 100 + Math.min(streak - 1, 4) * 25;
    score += points;
    awardGameScore(points, arena.label);
    completedCount += 1;
    root.dataset.state = "solved";
    form.hidden = true;
    showTechnicalDetail(milestone, currentIndex);
    updateHud();
    feedback.textContent = `Signal decoded! +${points} XP${streak > 1 ? ` · ${streak} checkpoint streak` : ""}. Technical checkpoint unlocked.`;
    status.textContent = "CHECKPOINT UNLOCKED";
    next.hidden = false;

    if (completedCount === arena.milestones.length) {
      next.textContent = "Complete arena";
    } else {
      next.textContent = "Next checkpoint";
    }
  });

  next.addEventListener("click", () => {
    if (!roundSolved) return;

    if (completedCount === arena.milestones.length) {
      root.dataset.state = "complete";
      roundLabel.textContent = "ARENA COMPLETE";
      clue.textContent = `Trace complete: ${arena.milestones.length} technical checkpoints decoded.`;
      scrambledLetters.replaceChildren();
      form.hidden = true;
      next.hidden = true;
      feedback.textContent = `Final score: ${score} XP · best streak: ×${bestStreak}. Replay to take another run.`;
      status.textContent = "ARENA CLEARED";
      reset.hidden = false;
      return;
    }

    currentIndex += 1;
    startRound();
  });

  start.addEventListener("click", startRound);
  reset.addEventListener("click", startRound);
  updateHud();
}

document.querySelectorAll("[data-milestone-arena]").forEach((mount) => {
  const arena = arenas[mount.dataset.milestoneArena];
  if (!arena) {
    console.error(`Unknown milestone arena: ${mount.dataset.milestoneArena}`);
    return;
  }
  mountArena(mount, arena, mount.dataset.milestoneArena);
});

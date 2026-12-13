let totalScore = 0;
let lastAward = "Play any game to start scoring.";

function formattedScore() {
  return totalScore.toLocaleString();
}

function refreshDisplays() {
  document.querySelectorAll("[data-global-xp]").forEach((display) => {
    display.textContent = formattedScore();
  });
  document.querySelectorAll("[data-score-last]").forEach((display) => {
    display.textContent = lastAward;
  });
}

export function awardGameScore(points, source) {
  if (!Number.isSafeInteger(points) || points < 0) {
    throw new RangeError("Game XP awards must be non-negative safe integers.");
  }
  if (typeof source !== "string" || source.trim().length === 0) {
    throw new TypeError("Game XP awards must include a source name.");
  }
  if (points === 0) return totalScore;
  if (!Number.isSafeInteger(totalScore + points)) {
    throw new RangeError("The combined game score exceeded its safe limit.");
  }

  totalScore += points;
  lastAward = `${source}: +${points} XP`;
  refreshDisplays();
  return totalScore;
}

export function createSharedScoreBadge(label = "COMBINED XP") {
  const badge = document.createElement("div");
  badge.className = "shared-xp-badge";
  badge.setAttribute("aria-hidden", "true");
  const caption = document.createElement("span");
  caption.textContent = label;
  const score = document.createElement("strong");
  score.dataset.globalXp = "";
  score.textContent = formattedScore();
  const unit = document.createElement("span");
  unit.textContent = "XP";
  badge.append(caption, score, unit);
  return badge;
}

refreshDisplays();

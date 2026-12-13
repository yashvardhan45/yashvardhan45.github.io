const toast = document.querySelector(".secret-toast");
const root = document.documentElement;
const eggTimeouts = new Map();
let toastTimeout = 0;

function registerRapidClick(element, targetClicks, message, mode, windowMs) {
  if (!element) return;
  let clicks = 0;
  let resetTimeout = 0;
  element.addEventListener("click", () => {
    clicks += 1;
    window.clearTimeout(resetTimeout);
    resetTimeout = window.setTimeout(() => {
      clicks = 0;
    }, windowMs);

    if (clicks === targetClicks) {
      clicks = 0;
      revealEgg(message, mode);
    }
  });
}

function revealEgg(message, mode) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  if (toastTimeout) window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 4200);

  if (mode) {
    root.classList.add(mode);
    window.clearTimeout(eggTimeouts.get(mode));
    eggTimeouts.set(
      mode,
      window.setTimeout(() => root.classList.remove(mode), 5000),
    );
  }
}

registerRapidClick(
  document.querySelector(".site-header .wordmark"),
  5,
  "Five loops deep. You found the little hello.",
  "egg-loop",
  2200,
);
registerRapidClick(
  document.querySelector(".status-dot"),
  3,
  "Status check: curiosity detected.",
  "egg-status",
  1800,
);
registerRapidClick(
  document.querySelector(".copyright-secret"),
  4,
  "Footer time loop unlocked. Thanks for sticking around.",
  "egg-footer",
  2200,
);

document
  .querySelector(".secret-trigger")
  ?.addEventListener("click", () => {
    revealEgg(
      "Hidden signal: 28° 32' N, 77° 23' E. Nice find.",
      "egg-orbit",
    );
  });

let typedKeys = "";
let sequenceIndex = 0;
const typedSecrets = [
  {
    word: "yash",
    message: "Developer signature unlocked. Thanks for exploring.",
    mode: "egg-signature",
  },
  {
    word: "pulsar",
    message: "Pulsar signal traced. You're tuned in.",
    mode: "egg-pulsar",
  },
];
const maxSecretLength = Math.max(...typedSecrets.map(({ word }) => word.length));
const secretSequence = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

document.addEventListener("keydown", (event) => {
  const target = event.target;
  if (
    target instanceof Element &&
    target.closest("input, textarea, select, button, a, canvas, [contenteditable=true]")
  ) {
    return;
  }

  if (event.key.length === 1) {
    typedKeys = `${typedKeys}${event.key.toLowerCase()}`.slice(-maxSecretLength);
    const secret = typedSecrets.find(({ word }) => typedKeys.endsWith(word));
    if (secret) {
      typedKeys = "";
      revealEgg(secret.message, secret.mode);
    }
  } else if (!event.key.startsWith("Arrow")) {
    typedKeys = "";
  }

  const expectedKey = secretSequence[sequenceIndex];
  if (event.key.toLowerCase() === expectedKey.toLowerCase()) {
    sequenceIndex += 1;
  } else {
    sequenceIndex = event.key === secretSequence[0] ? 1 : 0;
  }

  if (sequenceIndex === secretSequence.length) {
    sequenceIndex = 0;
    revealEgg("Secret sequence accepted. Enjoy the alternate signal.", "egg-palette");
  }
});

const hints = [
  "A tiny figure number rides beside the orbital sculpture.",
  "The small initials in the header enjoy repeat visits.",
  "Try typing the portfolio owner's first name on a quiet part of the page.",
  "The keyboard still remembers a classic old-school cheat code.",
  "A second keyboard word is hiding among Yash's backend tools.",
  "The green availability light has a secret if you tap it rapidly.",
  "The year in the footer has been waiting for a few extra clicks.",
];
const hintButton = document.querySelector(".hint-button");
if (hintButton) {
  const hintOutput = document.querySelector(".hint-output");
  const hintCount = document.querySelector(".hint-count");
  let revealedHints = 0;

  hintButton.addEventListener("click", () => {
    if (revealedHints >= hints.length) return;
    hintOutput.textContent = hints[revealedHints];
    revealedHints += 1;
    hintCount.textContent = `${revealedHints} / ${hints.length}`;
    if (revealedHints === hints.length) {
      hintButton.firstChild.textContent = "All hints revealed ";
      hintButton.disabled = true;
      hintButton.querySelector("span").textContent = "✓";
    }
  });
}

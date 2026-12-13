const toast = document.querySelector(".secret-toast");
const root = document.documentElement;
const eggTimeouts = new Map();
let toastTimeout = 0;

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

const logo = document.querySelector(".site-header .wordmark");
if (logo) {
  let clicks = 0;
  let resetClicksTimeout = 0;
  logo.addEventListener("click", () => {
    clicks += 1;
    window.clearTimeout(resetClicksTimeout);
    resetClicksTimeout = window.setTimeout(() => {
      clicks = 0;
    }, 2200);

    if (clicks === 5) {
      clicks = 0;
      revealEgg("Five loops deep. You found the little hello.", "egg-loop");
    }
  });
}

document
  .querySelector(".secret-trigger")
  ?.addEventListener("click", () => {
    revealEgg(
      "Hidden signal: 23° 25' N, 85° 26' E. Nice find.",
      "egg-orbit",
    );
  });

let typedKeys = "";
let sequenceIndex = 0;
const signature = "yash";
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
    typedKeys = `${typedKeys}${event.key.toLowerCase()}`.slice(-signature.length);
    if (typedKeys === signature) {
      typedKeys = "";
      revealEgg("Developer signature unlocked. Thanks for exploring.", "egg-signature");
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

const arenas = {
  forecasting: {
    label: "FORECASTING SYSTEM / DEEPAR",
    instruction: "Trace the model-evaluation path. Unlock each checkpoint to inspect the method and outcome.",
    milestones: [
      {
        title: "Extend the distribution set",
        detail:
          "Integrated Normal, Negative Binomial, and Beta probability distributions into DeepAR so the forecasting model could represent different dataset behaviors.",
      },
      {
        title: "Benchmark with negative log-likelihood",
        detail:
          "Built an automated NLL-based benchmarking framework to compare candidate distributions and select the best fit per dataset.",
      },
      {
        title: "Compare against the baseline",
        detail:
          "Evaluated DeepAR against MVLR across production datasets, using consistent forecast-performance comparisons rather than assuming one model fit every series.",
      },
      {
        title: "Measure the result",
        detail:
          "The comparative evaluation showed 15–20% improved forecasting accuracy. Mathematical output transformations also enabled richer frontend insight visualizations.",
      },
    ],
  },
  observability: {
    label: "RELIABILITY SYSTEM / OBSERVABILITY",
    instruction: "Follow the operational signals from measurement through incident response.",
    milestones: [
      {
        title: "Define service signals",
        detail:
          "Organized service monitoring around SLO-aligned REDS metrics so request behavior and reliability indicators could be inspected consistently.",
      },
      {
        title: "Build operational views",
        detail:
          "Created 10+ Grafana dashboards to make service health and operational metrics visible to the team.",
      },
      {
        title: "Connect alerting",
        detail:
          "Integrated PagerDuty alerting with the observability work so production issues could reach the on-call response workflow.",
      },
      {
        title: "Close the response loop",
        detail:
          "The combined dashboards and alerts improved incident visibility and helped reduce mean time to resolution (MTTR).",
      },
    ],
  },
  picasso: {
    label: "GENERATIVE AI / PICASSO",
    instruction: "Walk through the student-facing text-to-image product pipeline.",
    milestones: [
      {
        title: "Start from a text prompt",
        detail:
          "Built Picasso as an AI-powered image-generation web application so students could turn natural-language prompts into custom artwork.",
      },
      {
        title: "Fine-tune the model",
        detail:
          "Fine-tuned Stable Diffusion 2 using Hugging Face Trainer, with Google Colab GPU acceleration.",
      },
      {
        title: "Serve it as a web product",
        detail:
          "Implemented a Flask web interface around the image-generation workflow, connecting the model experience to a usable student-facing application.",
      },
      {
        title: "Validate the pilot",
        detail:
          "The production-ready pilot handled 100+ student requests, providing an initial real-world check of the creative tool.",
      },
    ],
  },
  "event-streaming": {
    label: "EVENT DELIVERY / MICROSERVICES",
    instruction: "Unlock each handoff in the event path, from application change to controlled rollout.",
    milestones: [
      {
        title: "Capture application changes",
        detail:
          "Set up Django signal events using the Observer pattern to react to relevant application-side changes.",
      },
      {
        title: "Define the message contract",
        detail:
          "Created Avro schemas and serializer functions to give event payloads a structured contract before they were published.",
      },
      {
        title: "Publish to the event stream",
        detail:
          "Connected the serializers to Apache Pulsar for microservices-based event streaming between services.",
      },
      {
        title: "Roll out and observe safely",
        detail:
          "Used LaunchDarkly feature flags for controlled A/B rollout and Grafana dashboards for end-to-end operational visibility.",
      },
    ],
  },
  "global-logic": {
    label: "PRODUCTION ENGINEERING / GLOBALLOGIC",
    instruction: "Explore the connected systems work behind forecasting, data operations, delivery, and reliability.",
    milestones: [
      {
        title: "Improve forecast selection",
        detail:
          "Extended DeepAR with three probability distributions and automated NLL evaluation; DeepAR vs. MVLR comparisons improved accuracy by 15–20% across production datasets.",
      },
      {
        title: "Automate customer data deletion",
        detail:
          "Developed a Django management-command workflow that securely deletes customer data from AWS S3 and the database using Django ORM, then integrated it with Rundeck for on-demand security-team use.",
      },
      {
        title: "Deliver service events",
        detail:
          "Connected Django signals, Avro schemas, serializers, and Apache Pulsar, with LaunchDarkly feature flags controlling A/B rollout.",
      },
      {
        title: "Make the system operable",
        detail:
          "Built 10+ Grafana dashboards for SLO-aligned REDS metrics and integrated PagerDuty alerting to improve visibility and reduce incident MTTR.",
      },
    ],
  },
  nivol: {
    label: "FULL-STACK DELIVERY / NIVOL HOSPITALITY",
    instruction: "Trace the cloud-kitchen mobile app from client screens to API verification.",
    milestones: [
      {
        title: "Build the mobile experience",
        detail:
          "Developed the Flutter application UI in Dart for a cloud-kitchen delivery service.",
      },
      {
        title: "Create the API layer",
        detail:
          "Implemented Node.js REST APIs to connect the mobile client to backend workflows.",
      },
      {
        title: "Handle identity and persistence",
        detail:
          "Added Nodemailer-based registration and login workflows, and integrated MongoDB Atlas to persist order-management and user data.",
      },
      {
        title: "Verify client-server behavior",
        detail:
          "Tested and validated API endpoints with Postman to check reliable communication between the app and backend.",
      },
    ],
  },
  education: {
    label: "ACADEMIC FOUNDATION / BIT MESRA",
    instruction: "Unlock the milestones behind the computer-science foundation.",
    milestones: [
      {
        title: "Study computer science",
        detail:
          "Earned a Bachelor of Technology in Computer Science and Engineering from Birla Institute of Technology, Mesra.",
      },
      {
        title: "Build the fundamentals",
        detail:
          "Graduated with a GPA of 8.26, grounding later work across backend engineering, data science, and production systems.",
      },
      {
        title: "Complete the degree",
        detail:
          "Completed the degree in November 2024 in Ranchi, Jharkhand.",
      },
    ],
  },
  recognition: {
    label: "RECOGNITION / IMPACT",
    instruction: "Reveal the outcomes recognized beyond day-to-day delivery.",
    milestones: [
      {
        title: "Reliability recognized",
        detail:
          "Received a GlobalLogic Spot Award for exceptional contributions to observability infrastructure and system reliability improvements.",
      },
      {
        title: "Compete with a startup idea",
        detail:
          "Won the BIT Nishan Startup Competition with a project-incubation initiative.",
      },
      {
        title: "Secure incubation support",
        detail:
          "The competition win secured ₹1.35 lakh in funding for project incubation.",
      },
    ],
  },
  toolkit: {
    label: "ENGINEERING TOOLKIT / SYSTEM MAP",
    instruction: "Move through the disciplines and inspect how the tools connect to the work.",
    milestones: [
      {
        title: "Model and evaluate",
        detail:
          "Python supports the forecasting and model-evaluation work; DeepAR, PyTorch, TensorFlow, and Hugging Face cover time-series and generative-AI workflows.",
      },
      {
        title: "Build services and contracts",
        detail:
          "Django, Flask, and Node.js support backend services; REST APIs, PostgreSQL, MongoDB, and Apache Pulsar cover persistence and service-to-service delivery.",
      },
      {
        title: "Operate production systems",
        detail:
          "Grafana, Prometheus, Jenkins, Rundeck, LaunchDarkly, and PagerDuty support observability, delivery workflows, controlled rollout, and incident response.",
      },
      {
        title: "Prototype and collaborate",
        detail:
          "Git/GitHub, Docker, AWS S3, Jupyter, Google Colab, VS Code, and Postman support source control, environments, data workflows, experimentation, and API validation.",
      },
    ],
  },
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  if (text) element.textContent = text;
  return element;
}

function mountArena(mount, arena, arenaIndex) {
  const root = createElement("div", "milestone-arena");
  const header = createElement("div", "milestone-header");
  const label = createElement("span", "milestone-label", arena.label);
  const counter = createElement(
    "span",
    "milestone-counter",
    `0 / ${arena.milestones.length} CHECKPOINTS`,
  );
  const progress = createElement("div", "milestone-progress");
  progress.setAttribute("role", "progressbar");
  progress.setAttribute("aria-label", `${arena.label} progress`);
  progress.setAttribute("aria-valuemin", "0");
  progress.setAttribute("aria-valuemax", String(arena.milestones.length));
  progress.setAttribute("aria-valuenow", "0");
  const progressFill = createElement("span", "milestone-progress-fill");
  progress.append(progressFill);
  header.append(label, counter, progress);

  const instruction = createElement(
    "p",
    "milestone-instruction",
    arena.instruction,
  );
  const track = createElement("div", "milestone-track");
  track.setAttribute("role", "group");
  track.setAttribute("aria-label", `${arena.label} checkpoints`);

  const detail = createElement("div", "milestone-detail");
  detail.id = `milestone-detail-${arenaIndex}`;
  detail.setAttribute("role", "status");
  detail.setAttribute("aria-live", "polite");
  detail.setAttribute("aria-atomic", "true");
  detail.textContent = "Select checkpoint 01 to begin the technical walkthrough.";

  const footer = createElement("div", "milestone-footer");
  const status = createElement("span", "milestone-status", "TRACE INCOMPLETE");
  const reset = createElement("button", "milestone-reset", "Restart trace");
  reset.type = "button";
  reset.hidden = true;
  footer.append(status, reset);

  const checkpoints = arena.milestones.map((milestone, index) => {
    const button = createElement("button", "milestone-node");
    button.type = "button";
    button.disabled = index !== 0;
    button.setAttribute("aria-describedby", detail.id);
    button.setAttribute("aria-pressed", "false");
    const number = createElement(
      "span",
      "milestone-node-number",
      String(index + 1).padStart(2, "0"),
    );
    const title = createElement("span", "milestone-node-title", milestone.title);
    button.append(number, title);
    button.addEventListener("click", () => revealCheckpoint(index));
    track.append(button);
    return button;
  });

  let revealed = 0;
  let selected = -1;

  function revealCheckpoint(index) {
    if (index >= revealed) {
      revealed = index + 1;
      if (checkpoints[index + 1]) checkpoints[index + 1].disabled = false;
    }

    selected = index;
    checkpoints.forEach((checkpoint, checkpointIndex) => {
      checkpoint.classList.toggle("is-selected", checkpointIndex === selected);
      checkpoint.classList.toggle("is-unlocked", checkpointIndex < revealed);
      checkpoint.setAttribute(
        "aria-pressed",
        String(checkpointIndex === selected),
      );
    });

    detail.replaceChildren(
      createElement(
        "span",
        "milestone-detail-index",
        `CHECKPOINT ${String(index + 1).padStart(2, "0")} / ${String(arena.milestones.length).padStart(2, "0")}`,
      ),
      createElement("strong", "milestone-detail-title", arena.milestones[index].title),
      createElement("p", "milestone-detail-copy", arena.milestones[index].detail),
    );

    counter.textContent = `${revealed} / ${arena.milestones.length} CHECKPOINTS`;
    progress.setAttribute("aria-valuenow", String(revealed));
    progressFill.style.width = `${(revealed / arena.milestones.length) * 100}%`;
    const completed = revealed === arena.milestones.length;
    status.textContent = completed
      ? "TRACE COMPLETE"
      : `${arena.milestones.length - revealed} CHECKPOINT${arena.milestones.length - revealed === 1 ? "" : "S"} REMAINING`;
    reset.hidden = !completed;
  }

  reset.addEventListener("click", () => {
    revealed = 0;
    selected = -1;
    checkpoints.forEach((checkpoint, index) => {
      checkpoint.disabled = index !== 0;
      checkpoint.classList.remove("is-selected", "is-unlocked");
      checkpoint.setAttribute("aria-pressed", "false");
    });
    counter.textContent = `0 / ${arena.milestones.length} CHECKPOINTS`;
    progress.setAttribute("aria-valuenow", "0");
    progressFill.style.width = "0%";
    status.textContent = "TRACE INCOMPLETE";
    detail.textContent = "Select checkpoint 01 to begin the technical walkthrough.";
    reset.hidden = true;
    checkpoints[0].focus();
  });

  root.append(header, instruction, track, detail, footer);
  mount.replaceChildren(root);
}

document.querySelectorAll("[data-milestone-arena]").forEach((mount, index) => {
  const arena = arenas[mount.dataset.milestoneArena];
  if (!arena) {
    console.error(`Unknown milestone arena: ${mount.dataset.milestoneArena}`);
    return;
  }
  mountArena(mount, arena, index + 1);
});

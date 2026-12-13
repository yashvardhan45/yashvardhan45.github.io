export const arenas = {
  forecasting: {
    label: "FORECASTING SYSTEM / DEEPAR",
    instruction: "Trace the model-evaluation path. Unlock each checkpoint to inspect the method and outcome.",
    milestones: [
      {
        title: "Extend the distribution set",
        term: "NORMAL",
        clue: "A probability distribution added to DeepAR alongside Negative Binomial and Beta.",
        detail:
          "Integrated Normal, Negative Binomial, and Beta probability distributions into DeepAR so the forecasting model could represent different dataset behaviors.",
      },
      {
        title: "Benchmark with negative log-likelihood",
        term: "NLL",
        clue: "The likelihood-based metric used to compare candidate distributions.",
        detail:
          "Built an automated NLL-based benchmarking framework to compare candidate distributions and select the best fit per dataset.",
      },
      {
        title: "Compare against the baseline",
        term: "MVLR",
        clue: "The baseline model evaluated against DeepAR on production datasets.",
        detail:
          "Evaluated DeepAR against MVLR across production datasets, using consistent forecast-performance comparisons rather than assuming one model fit every series.",
      },
      {
        title: "Measure the result",
        term: "DEEPAR",
        clue: "The probabilistic time-series forecasting model in this evaluation.",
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
        term: "REDS",
        clue: "The family of service metrics used to structure SLO-aligned monitoring.",
        detail:
          "Organized service monitoring around SLO-aligned REDS metrics so request behavior and reliability indicators could be inspected consistently.",
      },
      {
        title: "Build operational views",
        term: "GRAFANA",
        clue: "The dashboard platform used for 10+ operational views.",
        detail:
          "Created 10+ Grafana dashboards to make service health and operational metrics visible to the team.",
      },
      {
        title: "Connect alerting",
        term: "PAGERDUTY",
        clue: "The incident-alerting service integrated into the response workflow.",
        detail:
          "Integrated PagerDuty alerting with the observability work so production issues could reach the on-call response workflow.",
      },
      {
        title: "Close the response loop",
        term: "MTTR",
        clue: "The incident-resolution measure the observability work helped reduce.",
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
        term: "PROMPT",
        clue: "The text input students use to describe the artwork they want to generate.",
        detail:
          "Built Picasso as an AI-powered image-generation web application so students could turn natural-language prompts into custom artwork.",
      },
      {
        title: "Fine-tune the model",
        term: "HUGGINGFACE",
        clue: "The ecosystem whose Trainer was used to fine-tune Stable Diffusion 2.",
        detail:
          "Fine-tuned Stable Diffusion 2 using Hugging Face Trainer, with Google Colab GPU acceleration.",
      },
      {
        title: "Serve it as a web product",
        term: "FLASK",
        clue: "The Python web framework used for Picasso's student-facing interface.",
        detail:
          "Implemented a Flask web interface around the image-generation workflow, connecting the model experience to a usable student-facing application.",
      },
      {
        title: "Validate the pilot",
        term: "PILOT",
        clue: "The initial real-world release that handled 100+ student requests.",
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
        term: "DJANGO",
        clue: "The framework whose signals were used with the Observer pattern.",
        detail:
          "Set up Django signal events using the Observer pattern to react to relevant application-side changes.",
      },
      {
        title: "Define the message contract",
        term: "AVRO",
        clue: "The schema format used to define structured event payloads.",
        detail:
          "Created Avro schemas and serializer functions to give event payloads a structured contract before they were published.",
      },
      {
        title: "Publish to the event stream",
        term: "PULSAR",
        clue: "The messaging platform used for microservices event streaming.",
        detail:
          "Connected the serializers to Apache Pulsar for microservices-based event streaming between services.",
      },
      {
        title: "Roll out and observe safely",
        term: "LAUNCHDARKLY",
        clue: "The feature-flag platform used for controlled A/B rollout.",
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
        term: "NEGATIVEBINOMIAL",
        clue: "One of the three probability distributions added to DeepAR.",
        detail:
          "Extended DeepAR with three probability distributions and automated NLL evaluation; DeepAR vs. MVLR comparisons improved accuracy by 15–20% across production datasets.",
      },
      {
        title: "Automate customer data deletion",
        term: "RUNDECK",
        clue: "The platform security staff used to trigger the deletion job on demand.",
        detail:
          "Developed a Django management-command workflow that securely deletes customer data from AWS S3 and the database using Django ORM, then integrated it with Rundeck for on-demand security-team use.",
      },
      {
        title: "Deliver service events",
        term: "PULSAR",
        clue: "The event-streaming broker connected to Django serializers.",
        detail:
          "Connected Django signals, Avro schemas, serializers, and Apache Pulsar, with LaunchDarkly feature flags controlling A/B rollout.",
      },
      {
        title: "Make the system operable",
        term: "PAGERDUTY",
        clue: "The alerting integration used alongside Grafana reliability dashboards.",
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
        term: "FLUTTER",
        clue: "The framework used to build the delivery app UI in Dart.",
        detail:
          "Developed the Flutter application UI in Dart for a cloud-kitchen delivery service.",
      },
      {
        title: "Create the API layer",
        term: "NODEJS",
        clue: "The runtime used to build backend REST APIs for the app.",
        detail:
          "Implemented Node.js REST APIs to connect the mobile client to backend workflows.",
      },
      {
        title: "Handle identity and persistence",
        term: "MONGODB",
        clue: "The Atlas database used to persist user and order-management data.",
        detail:
          "Added Nodemailer-based registration and login workflows, and integrated MongoDB Atlas to persist order-management and user data.",
      },
      {
        title: "Verify client-server behavior",
        term: "POSTMAN",
        clue: "The API client used to test endpoint communication.",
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
        term: "MESRA",
        clue: "The Ranchi institute where Yash earned his bachelor's degree.",
        detail:
          "Earned a Bachelor of Technology in Computer Science and Engineering from Birla Institute of Technology, Mesra.",
      },
      {
        title: "Build the fundamentals",
        term: "GPA",
        clue: "The academic measure recorded as 8.26 on the resume.",
        detail:
          "Graduated with a GPA of 8.26, grounding later work across backend engineering, data science, and production systems.",
      },
      {
        title: "Complete the degree",
        term: "2024",
        clue: "The year the Computer Science and Engineering degree was completed.",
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
        term: "SPOTAWARD",
        clue: "The GlobalLogic recognition for observability and system reliability work.",
        detail:
          "Received a GlobalLogic Spot Award for exceptional contributions to observability infrastructure and system reliability improvements.",
      },
      {
        title: "Compete with a startup idea",
        term: "NISHAN",
        clue: "The BIT startup competition won with a project-incubation initiative.",
        detail:
          "Won the BIT Nishan Startup Competition with a project-incubation initiative.",
      },
      {
        title: "Secure incubation support",
        term: "1.35L",
        clue: "The amount of project-incubation funding secured from the competition win.",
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
        term: "PYTHON",
        clue: "The programming language used across forecasting and model-evaluation work.",
        detail:
          "Python supports the forecasting and model-evaluation work; DeepAR, PyTorch, TensorFlow, and Hugging Face cover time-series and generative-AI workflows.",
      },
      {
        title: "Build services and contracts",
        term: "DJANGO",
        clue: "A backend framework used for application workflows and event signals.",
        detail:
          "Django, Flask, and Node.js support backend services; REST APIs, PostgreSQL, MongoDB, and Apache Pulsar cover persistence and service-to-service delivery.",
      },
      {
        title: "Operate production systems",
        term: "PROMETHEUS",
        clue: "The metrics and monitoring tool in the production engineering toolkit.",
        detail:
          "Grafana, Prometheus, Jenkins, Rundeck, LaunchDarkly, and PagerDuty support observability, delivery workflows, controlled rollout, and incident response.",
      },
      {
        title: "Prototype and collaborate",
        term: "JUPYTER",
        clue: "An interactive notebook environment used for experimentation.",
        detail:
          "Git/GitHub, Docker, AWS S3, Jupyter, Google Colab, VS Code, and Postman support source control, environments, data workflows, experimentation, and API validation.",
      },
    ],
  },
};

import { awardGameScore } from "./game-score.js";

const questions = [
  {
    question: "Which forecasting model was enhanced with new probability distributions?",
    answers: ["DeepAR", "Stable Diffusion", "Node.js", "Flutter"],
    correct: 0,
    explanation: "DeepAR was benchmarked with Normal, Negative Binomial, and Beta distributions.",
  },
  {
    question: "What does the Picasso project help students create?",
    answers: ["Delivery schedules", "Grafana dashboards", "Text-prompted artwork", "Database schemas"],
    correct: 2,
    explanation: "Picasso is an AI image-generation app for creating artwork from text prompts.",
  },
  {
    question: "Which pair supported service observability and on-call alerting?",
    answers: ["Flutter + Postman", "Grafana + PagerDuty", "MongoDB + Nodemailer", "Jupyter + Colab"],
    correct: 1,
    explanation: "Grafana dashboards and PagerDuty alerting helped monitor service reliability.",
  },
];

const card = document.querySelector(".quiz-card");

if (card) {
  const step = card.querySelector(".quiz-step");
  const scoreOutput = card.querySelector(".quiz-score");
  const progress = card.querySelector(".quiz-progress-track");
  const progressFill = card.querySelector(".quiz-progress-fill");
  const questionOutput = card.querySelector(".quiz-question");
  const options = card.querySelector(".quiz-options");
  const feedback = card.querySelector(".quiz-feedback");
  const nextButton = card.querySelector(".quiz-next");
  let questionIndex = 0;
  let score = 0;
  let answered = false;
  let completed = false;

  function updateProgress(completedCount) {
    progress.setAttribute("aria-valuenow", String(completedCount));
    progressFill.style.width = `${(completedCount / questions.length) * 100}%`;
  }

  function renderQuestion() {
    const current = questions[questionIndex];
    answered = false;
    step.textContent = `QUESTION ${String(questionIndex + 1).padStart(2, "0")} / ${questions.length}`;
    scoreOutput.textContent = `${score} CORRECT`;
    questionOutput.textContent = current.question;
    options.replaceChildren();
    options.hidden = false;
    feedback.textContent = "Pick the answer you think is right.";
    nextButton.hidden = true;
    nextButton.querySelector("span").textContent = "→";
    nextButton.firstChild.textContent = questionIndex === questions.length - 1
      ? "See results "
      : "Next question ";

    current.answers.forEach((answer, answerIndex) => {
      const option = document.createElement("button");
      option.className = "quiz-option";
      option.type = "button";
      option.textContent = answer;
      option.addEventListener("click", () => selectAnswer(answerIndex));
      options.append(option);
    });
  }

  function selectAnswer(answerIndex) {
    if (answered) return;
    answered = true;
    const current = questions[questionIndex];
    const isCorrect = answerIndex === current.correct;
    if (isCorrect) {
      score += 1;
      awardGameScore(100, "Portfolio quiz");
    }
    scoreOutput.textContent = `${score} CORRECT`;

    [...options.children].forEach((option, index) => {
      option.disabled = true;
      if (index === current.correct) option.classList.add("is-correct");
      else if (index === answerIndex) option.classList.add("is-incorrect");
    });

    feedback.textContent = `${isCorrect ? "Correct! +100 XP." : "Not quite."} ${current.explanation}`;
    updateProgress(questionIndex + 1);
    nextButton.hidden = false;
  }

  function showResults() {
    completed = true;
    step.textContent = "QUIZ COMPLETE";
    questionOutput.textContent = `You got ${score} out of ${questions.length}.`;
    options.replaceChildren();
    options.hidden = true;
    feedback.textContent =
      score === questions.length
        ? "Perfect score. You really explored the portfolio!"
        : "Thanks for taking a look around. There’s always another detail to find.";
    nextButton.firstChild.textContent = "Play again ";
    nextButton.querySelector("span").textContent = "↻";
    nextButton.hidden = false;
    updateProgress(questions.length);
  }

  nextButton.addEventListener("click", () => {
    if (completed) {
      questionIndex = 0;
      score = 0;
      completed = false;
      updateProgress(0);
      renderQuestion();
    } else if (questionIndex === questions.length - 1) {
      showResults();
    } else {
      questionIndex += 1;
      renderQuestion();
    }
  });

  renderQuestion();
}

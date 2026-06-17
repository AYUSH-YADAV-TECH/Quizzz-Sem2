// script.js
// All quiz logic lives here. questionBank comes from questions.js
// (loaded before this file in index.html).

// ===== Grab elements from the DOM =====
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const categorySelect = document.getElementById("category-select");
const difficultySelect = document.getElementById("difficulty-select");
const startBtn = document.getElementById("start-btn");

const progressText = document.getElementById("progress-text");
const timerText = document.getElementById("timer-text");
const progressBarFill = document.getElementById("progress-bar-fill");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const scoreText = document.getElementById("score-text");
const nextBtn = document.getElementById("next-btn");

const resultScoreNumber = document.getElementById("result-score-number");
const resultPercentage = document.getElementById("result-percentage");
const resultTime = document.getElementById("result-time");
const resultMessage = document.getElementById("result-message");
const restartBtn = document.getElementById("restart-btn");

const themeToggleBtn = document.getElementById("theme-toggle-btn");
const quoteText = document.getElementById("quote-text");

// ===== State variables =====
// These hold everything about the quiz that's currently running.
let currentQuestions = [];   // the 10 questions chosen for this run
let currentIndex = 0;        // which question we are on (0 to 9)
let score = 0;                // number of correct answers so far
let hasAnswered = false;      // true once user picks an option for this question
let timerInterval = null;     // setInterval reference, so we can stop it later
let secondsElapsed = 0;       // total seconds since quiz started

// ===== Theme (dark/light mode), stored in localStorage =====
function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggleBtn.textContent = "☀️";
  } else {
    document.body.classList.remove("dark-mode");
    themeToggleBtn.textContent = "🌙";
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem("quizAppTheme");

  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    // No saved preference yet: fall back to the OS/browser preference
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
}

themeToggleBtn.addEventListener("click", function () {
  const isDark = document.body.classList.contains("dark-mode");
  const newTheme = isDark ? "light" : "dark";
  applyTheme(newTheme);
  localStorage.setItem("quizAppTheme", newTheme);
});

initTheme();

// ===== Random quote on the start screen (quotes array from quotes.js) =====
function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

showRandomQuote();

// ===== Press Enter on the start screen to start the quiz =====
document.addEventListener("keydown", function (event) {
  const isStartScreenActive = startScreen.classList.contains("active");
  if (event.key === "Enter" && isStartScreenActive) {
    startBtn.click();
  }
});


function showScreen(screenToShow) {
  startScreen.classList.remove("active");
  quizScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  screenToShow.classList.add("active");
}

// ===== Start button: build the question set and begin =====
startBtn.addEventListener("click", function () {
  const category = categorySelect.value;
  const difficulty = difficultySelect.value;

  // Pull the matching array from questionBank (defined in questions.js)
  currentQuestions = questionBank[category][difficulty];

  // Reset state for a fresh run
  currentIndex = 0;
  score = 0;
  secondsElapsed = 0;

  showScreen(quizScreen);
  startTimer();
  loadQuestion();
});

// ===== Timer (whole quiz, counts up) =====
function startTimer() {
  // Clear any old timer first, just in case
  clearInterval(timerInterval);

  timerInterval = setInterval(function () {
    secondsElapsed++;
    timerText.textContent = "Time: " + formatTime(secondsElapsed);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

// Converts seconds into "MM:SS" format
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const minutesStr = String(minutes).padStart(2, "0");
  const secondsStr = String(seconds).padStart(2, "0");
  return minutesStr + ":" + secondsStr;
}

// ===== Load and display the current question =====
function loadQuestion() {
  hasAnswered = false;
  nextBtn.disabled = true;

  const question = currentQuestions[currentIndex];

  // Update progress text and bar
  progressText.textContent = "Question " + (currentIndex + 1) + " of " + currentQuestions.length;
  const progressPercent = ((currentIndex) / currentQuestions.length) * 100;
  progressBarFill.style.width = progressPercent + "%";

  // Show score so far
  scoreText.textContent = "Score: " + score;

  // Set the question text
  questionText.textContent = question.question;

  // Clear old option buttons and build new ones
  optionsContainer.innerHTML = "";

  question.options.forEach(function (optionLabel, optionIndex) {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    button.textContent = optionLabel;

    button.addEventListener("click", function () {
      handleAnswer(optionIndex, button);
    });

    optionsContainer.appendChild(button);
  });
}

// ===== Handle when user clicks an option =====
function handleAnswer(selectedIndex, selectedButton) {
  // Stop double-clicks: once answered, ignore further clicks
  if (hasAnswered) return;
  hasAnswered = true;

  const question = currentQuestions[currentIndex];
  const correctIndex = question.correctIndex;
  const allOptionButtons = optionsContainer.querySelectorAll(".option-btn");

  // Disable all option buttons so the user can't change the answer
  allOptionButtons.forEach(function (btn) {
    btn.disabled = true;
  });

  if (selectedIndex === correctIndex) {
    // Correct answer
    selectedButton.classList.add("correct");
    score++;
  } else {
    // Wrong answer: mark the chosen one red, correct one green
    selectedButton.classList.add("wrong");
    allOptionButtons[correctIndex].classList.add("correct");
  }

  scoreText.textContent = "Score: " + score;
  nextBtn.disabled = false;
}

// ===== Next button: move to next question or finish quiz =====
nextBtn.addEventListener("click", function () {
  currentIndex++;

  if (currentIndex < currentQuestions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
});

// ===== Finish quiz: show result screen =====
function finishQuiz() {
  stopTimer();

  // Fill the progress bar fully before leaving the quiz screen
  progressBarFill.style.width = "100%";

  const total = currentQuestions.length;
  const percentage = Math.round((score / total) * 100);

  resultScoreNumber.textContent = score;
  resultPercentage.textContent = percentage + "%";
  resultTime.textContent = "Time taken: " + formatTime(secondsElapsed);
  resultMessage.textContent = getResultMessage(percentage);

  showScreen(resultScreen);
}

// Returns an encouraging message based on the score percentage
function getResultMessage(percentage) {
  if (percentage === 100) {
    return "Perfect score! You know your stuff.";
  } else if (percentage >= 70) {
    return "Great job! Solid performance.";
  } else if (percentage >= 40) {
    return "Not bad. A bit more practice will help.";
  } else {
    return "Keep practicing, you'll improve next time.";
  }
}

// ===== Restart button: go back to the start screen =====
restartBtn.addEventListener("click", function () {
  showRandomQuote();
  showScreen(startScreen);
});
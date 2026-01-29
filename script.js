const board = document.getElementById("board");
const ruleText = document.getElementById("rule");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const highScoreEl = document.getElementById("highScore");
const startBtn = document.getElementById("startBtn");

let score = 0;
let time = 60;
let gameActive = false;
let timer = null;
let ruleTimer = null;
let currentRule = {};

let highScore = localStorage.getItem("mindshiftHighScore") || 0;
highScoreEl.textContent = highScore;

const rules = [
  { text: "Click ONLY EVEN numbers", check: c => c.value % 2 === 0 },
  { text: "Click ONLY ODD numbers", check: c => c.value % 2 !== 0 },
  { text: "Click ONLY RED cards", check: c => c.color === "red" },
  { text: "Click ONLY BLUE cards", check: c => c.color === "blue" },
  { text: "Click numbers GREATER than 10", check: c => c.value > 10 }
];

startBtn.onclick = startGame;

function startGame() {
  score = 0;
  time = 60;
  gameActive = true;

  scoreEl.textContent = score;
  timeEl.textContent = time;
  ruleText.textContent = "Get Ready...";
  startBtn.disabled = true;

  generateBoard();
  changeRule();

  timer = setInterval(runTimer, 1000);
  ruleTimer = setInterval(changeRule, 5000);
}

function runTimer() {
  if (!gameActive) return;

  time--;
  if (time <= 0) {
    time = 0;
    timeEl.textContent = time;
    endGame();
    return;
  }
  timeEl.textContent = time;
}

function endGame() {
  gameActive = false;
  clearInterval(timer);
  clearInterval(ruleTimer);

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("mindshiftHighScore", highScore);
    highScoreEl.textContent = highScore;
  }

  startBtn.disabled = false;
  ruleText.textContent = "Game Over — Click Start to Play Again";
}

function generateBoard() {
  if (!gameActive) return;

  board.innerHTML = "";

  for (let i = 0; i < 16; i++) {
    const value = Math.floor(Math.random() * 20) + 1;
    const colors = ["red", "blue"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    const card = document.createElement("div");
    card.className = `card ${color}`;
    card.textContent = value;
    card.onclick = () => handleClick({ value, color });

    board.appendChild(card);
  }
}

function changeRule() {
  if (!gameActive) return;
  currentRule = rules[Math.floor(Math.random() * rules.length)];
  ruleText.textContent = currentRule.text;
}

function handleClick(card) {
  if (!gameActive) return;

  if (currentRule.check(card)) {
    score += card.value;
  } else {
    score -= 5;
    time = Math.max(0, time - 2);
  }

  scoreEl.textContent = score;
  timeEl.textContent = time;

  if (time === 0) {
    endGame();
    return;
  }

  generateBoard();
}

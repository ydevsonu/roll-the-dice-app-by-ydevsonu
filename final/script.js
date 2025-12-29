'use strict';

// DOM Elements
const players = [
  document.querySelector('.player--0'),
  document.querySelector('.player--1'),
];
const totalScores = [
  document.getElementById('score--0'),
  document.getElementById('score--1'),
];
const currentScores = [
  document.getElementById('current--0'),
  document.getElementById('current--1'),
];
const diceImage = document.querySelector('.dice');
const btnNewGame = document.querySelector('.btn--new');
const btnRollDice = document.querySelector('.btn--roll');
const btnHoldScore = document.querySelector('.btn--hold');

// Game State
let scoresArray, currentScore, activePlayerIndex, gameActive;

// Initialize Game
const setupGame = () => {
  scoresArray = [0, 0];
  currentScore = 0;
  activePlayerIndex = 0;
  gameActive = true;

  totalScores[0].textContent = 0;
  totalScores[1].textContent = 0;
  currentScores[0].textContent = 0;
  currentScores[1].textContent = 0;

  diceImage.style.display = 'none';
  players[0].classList.add('player--active');
  players[1].classList.remove('player--active');
  players[0].classList.remove('player--winner');
  players[1].classList.remove('player--winner');
};

setupGame();

// Switch Player
const togglePlayer = () => {
  currentScores[activePlayerIndex].textContent = 0;
  currentScore = 0;
  players[activePlayerIndex].classList.toggle('player--active');
  activePlayerIndex = activePlayerIndex === 0 ? 1 : 0;
  players[activePlayerIndex].classList.toggle('player--active');
};

// Roll Dice Event
btnRollDice.addEventListener('click', () => {
  if (!gameActive) return;

  const roll = Math.floor(Math.random() * 6) + 1;
  diceImage.src = `dice-${roll}.png`;
  diceImage.style.display = 'block';

  if (roll !== 1) {
    currentScore += roll;
    currentScores[activePlayerIndex].textContent = currentScore;
  } else {
    togglePlayer();
  }
});

// Hold Score Event
btnHoldScore.addEventListener('click', () => {
  if (!gameActive) return;

  scoresArray[activePlayerIndex] += currentScore;
  totalScores[activePlayerIndex].textContent = scoresArray[activePlayerIndex];

  if (scoresArray[activePlayerIndex] >= 10) {
    gameActive = false;
    diceImage.style.display = 'none';
    players[activePlayerIndex].classList.add('player--winner');
    players[activePlayerIndex].classList.remove('player--active');
  } else {
    togglePlayer();
  }
});

// New Game Event
btnNewGame.addEventListener('click', setupGame);

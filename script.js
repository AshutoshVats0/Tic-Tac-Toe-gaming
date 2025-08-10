const first = document.querySelectorAll(".first");
const statusText = document.getElementById("status");
const winnerVideo = document.getElementById("winnerVideo");

let player = "X";
let active = true;
let board = Array(9).fill("");


const startSound = new Audio("gameover.mp3");   
const winSound = new Audio("gamewinner.mp3");   
const drawSound = new Audio("draw.mp3");        

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];


function handleClick(e) {
  const i = e.target.dataset.index;
  if (!active || board[i]) return;

  board[i] = player;
  e.target.textContent = player;

  if (checkWinner()) {
    statusText.textContent = `Player ${player} wins!`;
    winSound.play();
    showWinnerVideo();
    active = false;
  } else if (!board.includes("")) {
    statusText.textContent = "It's a draw!";
    drawSound.play(); 
    active = false;
  } else {
    player = player === "X" ? "O" : "X";
    statusText.textContent = `Player ${player}'s turn`;
  }
}


function checkWinner() {
  return wins.some(([a, b, c]) => board[a] && board[a] === board[b] && board[b] === board[c]);
}

function showWinnerVideo() {
  winnerVideo.style.display = "block";
  winnerVideo.play();
}


function hideWinnerVideo() {
  winnerVideo.pause();
  winnerVideo.currentTime = 0;
  winnerVideo.style.display = "none";
}


function resetGame() {
  board.fill("");
  player = "X";
  active = true;
  statusText.textContent = "Player X's turn";
  first.forEach(cell => cell.textContent = ""); // ✅ fixed here
  startSound.play();
  hideWinnerVideo();
}



first.forEach(first => first.addEventListener("click", handleClick));


//creating XO game

const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

const cells = [...document.querySelectorAll(".cell")];
const statusEl = document.getElementById("status");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawsEl = document.getElementById("score-draws");
const restartBtn = document.getElementById("restart-btn");
const resetScoreBtn = document.getElementById("reset-score-btn");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;
const scores = { X: 0, O: 0, draws: 0 };

function checkWinner() {
    for (const line of WIN_LINES) {
        const [a, b, c] = line;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return { winner: board[a], line };
        }

    }
    if (board.every(Boolean)) {
        return { winner: "draw", line: [] };
    }
    return null;
}

function renderScores() {
    scoreXEl.textContent = scores.X;
    scoreOEl.textContent = scores.O;
    scoreDrawsEl.textContent = scores.draws;
}

function handleCellClick(e) {
    const cell = e.currentTarget;
    const idx = Number(cell.dataset.index);
    if (gameOver || board[idx]) return;

    board[idx] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.disabled = true;


    const result = checkWinner();
    if (result) {
        gameOver = true;
        if (result.winner === "draw") {
            scores.draws += 1;
            statusEl.textContent = "It's a draw!";
        } else {
            scores[result.winner] += 1;
            result.line.forEach((i) => cells[i].classList.add("win"));
            statusEl.textContent = `Player ${result.winner} wins!`;
        }
        cells.forEach((c) => (c.disabled = true));
        renderScores();
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function restartRound() {
    board = Array(9).fill(null);
    currentPlayer = "X";
    gameOver = false;
    cells.forEach((cell) => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("win");
    });
    statusEl.textContent = "Player X's turn";
}

function resetScores() {
    scores.X = 0;
    scores.O = 0;
    scores.draws = 0;
    renderScores();
    restartRound();
}

cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartRound);
resetScoreBtn.addEventListener("click", resetScores);
renderScores();
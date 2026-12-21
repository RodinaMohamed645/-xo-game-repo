const cells = document.querySelectorAll("[data-cell]");
let currentPlayer = "X";
let gameOver = false;
let scoreX = 0;
let scoreO = 0;
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
cells.forEach(cell => {
    cell.addEventListener("click", () => {
          if (gameOver) {
            return;
        }
        if (cell.textContent !== "") {
            return;
        }

      cell.textContent = currentPlayer;
    if ([...cells].every(cell => cell.textContent !== "")) {
    gameOver = true;
    document.getElementById("game-status").textContent = "It's a Draw!";
    return;
}

if (checkWinner()) {
    if (currentPlayer === "X") {
    scoreX++;
    document.getElementById("score-x").textContent = scoreX;
} else {
    scoreO++;
    document.getElementById("score-o").textContent = scoreO;
}
    winningCombinations.forEach(combination => {
    if (combination.every(index => cells[index].textContent === currentPlayer)) {
        combination.forEach(index => {
            cells[index].classList.add("winner");
        });
    }
});
    gameOver = true;

    document.getElementById("game-status").textContent =
        `Player ${currentPlayer} wins!`;
    return;
}

currentPlayer = currentPlayer === "X" ? "O" : "X";

document.getElementById("game-status").textContent =
    `Player ${currentPlayer}'s turn`;
    });
});
function checkWinner() {
    return winningCombinations.some(combination => {
        return combination.every(index => {
            return cells[index].textContent === currentPlayer;
        });
    });
}
function resetGame() {
cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
});
currentPlayer = "X";
gameOver = false;

document.getElementById("game-status").textContent =
    "Player X's turn";
}
document.getElementById("restart-button").addEventListener("click", resetGame);
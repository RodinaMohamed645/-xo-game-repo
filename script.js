const cells = document.querySelectorAll("[data-cell]");
let currentPlayer = "X";
cells.forEach(cell => {
    cell.addEventListener("click", () => {
        if (cell.textContent !== "") {
            return;
        }

        cell.textContent = currentPlayer;

        currentPlayer = currentPlayer === "X" ? "O" : "X";
    });
});
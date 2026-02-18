const board = document.getElementById("board");
const turnText = document.getElementById("turnText");
const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");

let cells = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let xScore = 0;
let oScore = 0;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function createBoard() {
    board.innerHTML = "";
    cells.forEach((cell, index) => {
        const div = document.createElement("div");
        div.classList.add("cell");
        div.innerText = cell;
        div.addEventListener("click", () => makeMove(index));
        board.appendChild(div);
    });
}

function makeMove(index) {
    if (cells[index] !== "" || !gameActive) return;

    cells[index] = currentPlayer;
    createBoard();
    checkWinner();

    if (gameActive) {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        turnText.innerText = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner() {
    for (let pattern of winPatterns) {
        const [a,b,c] = pattern;
        if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {

            highlightWin(pattern);

            turnText.innerText = `Player ${cells[a]} Wins!`;
            gameActive = false;

            if (cells[a] === "X") {
                xScore++;
                xScoreText.innerText = xScore;
            } else {
                oScore++;
                oScoreText.innerText = oScore;
            }

            return;
        }
    }

    if (!cells.includes("")) {
        turnText.innerText = "It's a Draw!";
        gameActive = false;
    }
}

function highlightWin(pattern) {
    const allCells = document.querySelectorAll(".cell");
    pattern.forEach(index => {
        allCells[index].classList.add("win");
    });
}

function restartGame() {
    cells = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    turnText.innerText = "Player X's Turn";
    createBoard();
}

createBoard();

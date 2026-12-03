// VIEW

const emptySquare = `<div class="square"></div>`;
const playerSquare = `<div class="square player">🧭</div>`;

function updateView() {
    document.getElementById("app").innerHTML = /*HTML*/ `
        <main>
            <h1>Skattejakt</h1>

            <p>Finn den skjulte skatten ved å bevege deg rundt på brettet!</p>

            <div>${generateInformation()}</div>

            <div class="dpad">
                <button onclick="moveUp()">↑</button>

                <div class="dpad-middle">
                    <button onclick="moveLeft()">←</button>
                    <button onclick="moveDown()">↓</button>
                    <button onclick="moveRight()">→</button>
                </div>
            </div>

            <button class="restart" onclick="startGame()">
                Nytt spill
            </button>
        </main>
    `;
}

function generateInformation() {
    return /*HTML*/ `
        <p>Antall trekk: ${moves}</p>

        <p>
            Rad: ${getRow(playerIndex)}
            |
            Kolonne: ${getColumn(playerIndex)}
        </p>

        <div class="board">
            ${showBoard()}
        </div>

        <div class="${getStatusClass()}">
            ${getStatusMessage()}
        </div>
    `;
}

function showBoard() {
    return drawPattern(playerIndex)
        + playerSquare
        + drawPattern(boardSize - playerIndex - 1);
}

function drawPattern(amount) {
    return emptySquare.repeat(amount);
}

function getStatusMessage() {
    if (gameOver) {
        return `Gratulerer! Du fant skatten på ${moves} trekk!`;
    } else {
        return "Finn skatten!";
    }
}

function getStatusClass() {
    if (gameOver) {
        return "status won";
    } else {
        return "status";
    }
}

function getRow(index) {
    return Math.floor(index / rowSize) + 1;
}

function getColumn(index) {
    return index % rowSize + 1;
}
// TODO: Lag en funksjon med returverdi som gir en passende statusmelding.

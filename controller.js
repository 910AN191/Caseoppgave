 // CONTROLLER

function moveRight() {
    if (!gameOver && playerIndex % rowSize !== rowSize - 1) {
        movePlayer(1);
    }
}

function moveLeft() {
    if (!gameOver && playerIndex % rowSize !== 0) {
        movePlayer(-1);
    }
}

function moveUp() {
    if (!gameOver && playerIndex >= rowSize) {
        movePlayer(-rowSize);
    }
}

function moveDown() {
    if (!gameOver && playerIndex < boardSize - rowSize) {
        movePlayer(rowSize);
    }
}

function movePlayer(amount) {
    playerIndex += amount;
    moves++;
    checkTreasure();
    updateView();
}

function checkTreasure() {
    if (playerIndex === treasureIndex) {
        gameOver = true;
    }
}

function startGame() {
    playerIndex = 0;
    moves = 0;
    gameOver = false;

    treasureIndex = Math.floor(Math.random() * (boardSize - 1)) + 1;

    updateView();
}

startGame();
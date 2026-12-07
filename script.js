// let score = 0;

// const button = document.querySelector("#clickButton");
// const scoreText = document.querySelector("#score");

// button.addEventListener("click", function() {
//     score++;
//     scoreText.textContent = score;
// });




const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");

const scoreText = document.querySelector("#score");
const message = document.querySelector("#message");
const restart = document.querySelector("#restart");

const size = 20;

let snake;
let food;
let dx;
let dy;
let score;
let timer;
let gameOver;

// Начало игры
function startGame() {
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];

    food = { x: 15, y: 10 };

    dx = 1;
    dy = 0;

    score = 0;
    gameOver = false;

    scoreText.textContent = score;
    message.textContent = "Игра началась!";

    clearInterval(timer);

    drawGame();

    timer = setInterval(gameLoop, 120);
}

// Рисуем игру
function drawGame() {
    ctx.clearRect(0, 0, 400, 400);

    // Рисуем змейку
    snake.forEach(function(part) {
        ctx.fillStyle = "lime";

        ctx.fillRect(
            part.x * size,
            part.y * size,
            size - 2,
            size - 2
        );
    });

    // Рисуем еду
    ctx.fillStyle = "red";

    ctx.fillRect(
        food.x * size,
        food.y * size,
        size - 2,
        size - 2
    );
}

// Основная логика игры
function gameLoop() {
    const head = {
        x: snake[0].x + dx,
        y: snake[0].y + dy
    };

    // Проверяем столкновение со стенами
    if (
        head.x < 0 ||
        head.x >= 20 ||
        head.y < 0 ||
        head.y >= 20
    ) {
        endGame();
        return;
    }

    // Проверяем столкновение со змейкой
    if (snake.some(part =>
        part.x === head.x && part.y === head.y
    )) {
        endGame();
        return;
    }

    snake.unshift(head);

    // Проверяем, съела ли змейка еду
    if (
        head.x === food.x &&
        head.y === food.y
    ) {
        score++;

        scoreText.textContent = score;

        food = {
            x: Math.floor(Math.random() * 20),
            y: Math.floor(Math.random() * 20)
        };
    } else {
        snake.pop();
    }

    drawGame();
}

// Управление клавиатурой
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowUp" && dy !== 1) {
        dx = 0;
        dy = -1;
    }

    if (event.key === "ArrowDown" && dy !== -1) {
        dx = 0;
        dy = 1;
    }

    if (event.key === "ArrowLeft" && dx !== 1) {
        dx = -1;
        dy = 0;
    }

    if (event.key === "ArrowRight" && dx !== -1) {
        dx = 1;
        dy = 0;
    }
});

// Конец игры
function endGame() {
    clearInterval(timer);

    gameOver = true;

    message.textContent = "Игра окончена!";

}

// Кнопка перезапуска
restart.addEventListener("click", startGame);

// Запускаем игру
startGame();

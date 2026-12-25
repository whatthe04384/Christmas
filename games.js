const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let gameLoop = null;
let currentGame = null;
let score = 0;

function updateScore(val) {
    score = val;
    document.getElementById('game-score').innerText = score;
}

function stopGame() {
    clearInterval(gameLoop);
    currentGame = null;
    document.getElementById('game-area').style.display = 'none';
    document.getElementById('snake-pad').style.display = 'none';
}

function startGame(type) {
    clearInterval(gameLoop);
    currentGame = type;
    updateScore(0);
    document.getElementById('game-area').style.display = 'block';
    document.getElementById('snake-pad').style.display = (type === 'snake') ? 'flex' : 'none';

    if (type === 'snake') initSnake();
    if (type === 'tetris') initTetris();
    if (type === 'race') initRace();
}

window.addEventListener('keydown', function(e) {
    if (currentGame && ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
    }
});

// ================= 1. НОВОГОДНЯЯ ЗМЕЙКА (МЕДЛЕННАЯ + СТРЕЛКИ) =================
let snake, food, dx, dy;

function setSnakeDir(newDx, newDy) {
    if (newDx !== 0 && dx === 0) { dx = newDx; dy = 0; }
    if (newDy !== 0 && dy === 0) { dx = 0; dy = newDy; }
}

function initSnake() {
    document.getElementById('game-title').innerText = '🐍 Новогодняя змейка';
    document.getElementById('game-controls-hint').innerText = 'Управление: стрелки на клавиатуре или кнопки ниже';
    snake = [{x: 140, y: 180}, {x: 120, y: 180}, {x: 100, y: 180}];
    dx = 20; dy = 0;
    spawnFood();
    // Скорость уменьшена: 240 мс вместо 130 мс
    gameLoop = setInterval(drawSnake, 240);
}

function spawnFood() {
    food = {
        x: Math.floor(Math.random() * 15) * 20,
        y: Math.floor(Math.random() * 18) * 20
    };
}

function drawSnake() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};

    if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height ||
        snake.some(s => s.x === head.x && s.y === head.y)) {
        alert('Игра окончена! Счёт: ' + score);
        return initSnake();
    }

    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
        updateScore(score + 10);
        spawnFood();
    } else {
        snake.pop();
    }

    ctx.font = '18px Arial';
    ctx.fillText('🎁', food.x + 1, food.y + 17);

    snake.forEach((part, idx) => {
        ctx.fillStyle = idx === 0 ? '#ffd700' : '#00e676';
        ctx.fillRect(part.x + 1, part.y + 1, 18, 18);
    });
}


// ================= 2. ТЕТРИС С ПОДАРКАМИ =================
const COLS = 10, ROWS = 12, BLOCK = 30;
let board, piece, pieceX, pieceY, pieceColor;
const SHAPES = [
    [[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]], [[1,1,0],[0,1,1]], [[0,1,1],[1,1,0]]
];
const COLORS = ['#ff4d4d', '#ffd700', '#00e676', '#00b0ff', '#ff4081'];

function initTetris() {
    document.getElementById('game-title').innerText = '🎁 Подарочный Тетрис';
    document.getElementById('game-controls-hint').innerText = 'Влево/Вправо — двигать, Вверх — повернуть, Вниз — ускорить';
    board = Array.from({length: ROWS}, () => Array(COLS).fill(0));
    spawnPiece();
    gameLoop = setInterval(dropTetris, 500);
}

function spawnPiece() {
    const idx = Math.floor(Math.random() * SHAPES.length);
    piece = SHAPES[idx];
    pieceColor = COLORS[idx];
    pieceX = 3; pieceY = 0;
    if (collide(pieceX, pieceY, piece)) {
        alert('Стакан полон! Счёт: ' + score);
        initTetris();
    }
}

function collide(nx, ny, shape) {
    return shape.some((row, r) => row.some((val, c) => {
        if (!val) return false;
        let x = nx + c, y = ny + r;
        return x < 0 || x >= COLS || y >= ROWS || (y >= 0 && board[y][x]);
    }));
}

function dropTetris() {
    if (!collide(pieceX, pieceY + 1, piece)) {
        pieceY++;
    } else {
        piece.forEach((row, r) => row.forEach((val, c) => {
            if (val && pieceY + r >= 0) board[pieceY + r][pieceX + c] = pieceColor;
        }));
        for (let r = ROWS - 1; r >= 0; r--) {
            if (board[r].every(cell => cell !== 0)) {
                board.splice(r, 1);
                board.unshift(Array(COLS).fill(0));
                updateScore(score + 100);
                r++;
            }
        }
        spawnPiece();
    }
    drawTetris();
}

function drawTetris() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (board[r][c]) drawGiftBlock(c, r, board[r][c]);
        }
    }
    piece.forEach((row, r) => row.forEach((val, c) => {
        if (val) drawGiftBlock(pieceX + c, pieceY + r, pieceColor);
    }));
}

function drawGiftBlock(c, r, color) {
    ctx.fillStyle = color;
    ctx.fillRect(c * BLOCK + 1, r * BLOCK + 1, BLOCK - 2, BLOCK - 2);
    ctx.fillStyle = '#fff';
    ctx.fillRect(c * BLOCK + 13, r * BLOCK + 1, 4, BLOCK - 2);
    ctx.fillRect(c * BLOCK + 1, r * BLOCK + 13, BLOCK - 2, 4);
}

// ================= 3. ГОНКИ НА САНКАХ =================
let sledX, obstacles;
function initRace() {
    document.getElementById('game-title').innerText = '🛷 Гонки на санках';
    document.getElementById('game-controls-hint').innerText = 'Стрелки Влево / Вправо — объезжай ёлки 🎄!';
    sledX = 130;
    obstacles = [];
    gameLoop = setInterval(drawRace, 40);
}

function drawRace() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (Math.random() < 0.06) {
        obstacles.push({x: Math.random() * 260 + 10, y: -30});
    }

    ctx.font = '32px Arial';
    ctx.fillText('🛷', sledX, 340);

    for (let i = obstacles.length - 1; i >= 0; i--) {
        let obs = obstacles[i];
        obs.y += 5;
        ctx.fillText('🎄', obs.x, obs.y);

        if (obs.y > 305 && obs.y < 350 && Math.abs(obs.x - sledX) < 26) {
            alert('Врезались в ёлку! Счёт: ' + score);
            return initRace();
        }
        if (obs.y > 380) {
            obstacles.splice(i, 1);
            updateScore(score + 5);
        }
    }
}

// ================= ОБЩЕЕ УПРАВЛЕНИЕ КЛАВИАТУРОЙ =================
document.addEventListener('keydown', e => {
    if (currentGame === 'snake') {
        if (e.key === 'ArrowUp' && dy === 0) { dx = 0; dy = -20; }
        if (e.key === 'ArrowDown' && dy === 0) { dx = 0; dy = 20; }
        if (e.key === 'ArrowLeft' && dx === 0) { dx = -20; dy = 0; }
        if (e.key === 'ArrowRight' && dx === 0) { dx = 20; dy = 0; }
    } else if (currentGame === 'tetris') {
        if (e.key === 'ArrowLeft' && !collide(pieceX - 1, pieceY, piece)) pieceX--;
        if (e.key === 'ArrowRight' && !collide(pieceX + 1, pieceY, piece)) pieceX++;
        if (e.key === 'ArrowDown') dropTetris();
        if (e.key === 'ArrowUp') {
            const rotated = piece[0].map((_, i) => piece.map(row => row[i]).reverse());
            if (!collide(pieceX, pieceY, rotated)) piece = rotated;
        }
        drawTetris();
    } else if (currentGame === 'race') {
        if (e.key === 'ArrowLeft' && sledX > 10) sledX -= 22;
        if (e.key === 'ArrowRight' && sledX < 255) sledX += 22;
    }
});

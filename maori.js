let tiles = [];
let matrix = [];
let ship = [];

let unwrapBorder = {
    01: 0, 02: 1, 03: 2, 04: 3, 15: 4, 25: 5, 35: 6, 45: 7, 54: 8, 53: 9,
    52: 10, 51: 11, 40: 12, 30: 13, 20: 14, 10: 15
};

let files = [
    "bottom-1-0-0-0-0-0-1.jpg 1 0 0 0 0 0 1",
    "bottom-1-0-1-0-0-0-2.jpg 1 0 1 0 0 0 2",
    "bottom-1-0-1-0-1-0-1.jpg 1 0 1 0 1 0 1",
    "bottom-1-1-0-0-0-0-1.jpg 1 1 0 0 0 0 1",
    "bottom-1-1-0-0-0-0-2.jpg 1 1 0 0 0 0 2",
    "bottom-2-0-0-0-0-0-3.jpg 2 0 0 0 0 0 3",
    "end-0-0-0-0-0-0-5.jpg 0 0 0 0 0 0 5",
    "end-0-0-0-0-1-0-3.jpg 0 0 0 0 1 0 3",
    "island-0-0-1-0-0-0-1.jpg 0 0 1 0 0 0 1",
    "island-1-0-0-0-0-0-2.jpg 1 0 0 0 0 0 2",
    "island-1-0-0-1-0-0-2.jpg 1 0 0 1 0 0 2",
    "island-1-0-2-0-0-0-2.jpg 1 0 2 0 0 0 2",
    "island-2-0-0-0-0-0-3.jpg 2 0 0 0 0 0 3",
    "left-0-0-0-1-0-0-1.jpg 0 0 0 1 0 0 1",
    "left-1-0-0-0-0-0-3.jpg 1 0 0 0 0 0 3",
    "left-1-0-0-0-1-0-1.jpg 1 0 0 0 1 0 1",
    "left-1-0-1-0-0-0-1.jpg 1 0 1 0 0 0 1",
    "left-1-0-1-1-0-0-1.jpg 1 0 1 1 0 0 1",
    "left-1-1-0-0-0-0-3.jpg 1 1 0 0 0 0 3",
    "left_b-1-0-1-0-0-0-1.jpg 1 0 1 0 0 0 1",
    "middle_vertical-2-0-0-0-0-0-1.jpg 2 0 0 0 0 0 1",
    "middle_horizontal-2-0-0-0-0-0-1.jpg 2 0 0 0 0 0 1",
    "middle_horizontal-3-0-0-0-0-0-3.jpg 3 0 0 0 0 0 3",
    "middle_horizontal-3-1-0-0-0-0-3.jpg 3 1 0 0 0 0 3",
    "middle_vertical-3-0-0-0-0-0-3.jpg 3 0 0 0 0 0 3",
    "middle_vertical-3-1-0-0-0-0-3.jpg 3 1 0 0 0 0 3",
    "right-0-0-1-0-1-0-1.jpg 0 0 1 0 1 0 1",
    "right-0-0-2-0-0-0-1.jpg 0 0 2 0 0 0 1",
    "right-1-0-0-1-0-0-1.jpg 1 0 0 1 0 0 1",
    "right-1-0-1-0-0-0-1.jpg 1 0 1 0 0 0 1",
    "right-1-0-2-0-0-0-2.jpg 1 0 2 0 0 0 2",
    "right-1-1-0-0-0-0-1.jpg 1 1 0 0 0 0 1",
    "right-2-0-0-0-0-0-2.jpg 2 0 0 0 0 0 2",
    "right-2-0-0-0-1-0-1.jpg 2 0 0 0 1 0 1",
    "right-2-0-1-0-0-0-1.jpg 2 0 1 0 0 0 1",
    "right-2-1-0-0-0-0-2.jpg 2 1 0 0 0 0 2",
    "top-0-0-1-0-0-0-2.jpg 0 0 1 0 0 0 2",
    "top-1-0-0-0-1-0-1.jpg 1 0 0 0 1 0 1",
    "top-1-0-1-0-0-0-1.jpg 1 0 1 0 0 0 1",
    "top-1-0-1-1-0-0-1.jpg 1 0 1 1 0 0 1",
    "top-1-1-0-0-0-0-1.jpg 1 1 0 0 0 0 1",
    "top-2-0-0-0-0-0-3.jpg 2 0 0 0 0 0 3",
    "top-2-0-1-0-0-0-1.jpg 2 0 1 0 0 0 1",
    "top-2-1-0-0-0-0-2.jpg 2 1 0 0 0 0 2",
    "volcano-0-0-0-0-0-1-2.jpg 0 0 0 0 0 1 2",
    "water-0-0-0-0-0-0-3.jpg 0 0 0 0 0 0 3",
    "water-0-0-0-1-0-0-7.jpg 0 0 0 1 0 0 7",
    "water-0-0-2-0-0-0-1.jpg 0 0 2 0 0 0 1",
    "water_b-0-0-0-0-0-0-3.jpg 0 0 0 0 0 0 3",
    "water_c-0-0-0-0-0-0-3.jpg 0 0 0 0 0 0 3"
];

let indexTable = [];
let players = [];
let playerOffscreens = [];

let move;

let default_tile;
let backside_tile;
let playerboard;
let shell;

let xColumns;
let yRows;
let lastColumns = -1;
let lastRows = -1;
let startColumns;
let startRows;
let tileSize = 80;
let matrixOffsetX = 0;
let matrixOffsetY = 10;
let totalNumTiles = 0;
let shipAngle = 0;
let offsetShip = 0;
let shipDistance;
let isMoving = false;
let isSelecting = false;
let isPlacingImg = false;
let isDiscarding = false;
let x;
let y;
let stateMachine = 0;
let rotateImg = 0;
let active = 0;
let focusedPlayer = 0;
let boatDistance;
let shellCounter;
let isStorage;
let gameInProgress = false;
let currentPlayer;
let playerNumber;
let gameState;

let isLocalGame = true;

let socket;
var timeleft = 0;
let id, roomId;

let maxNumPlayers = 5
let minNumPlayers = 2;
let numPlayers

let playerName;

let placingStorage;

// let playerLocations = [
//     [matrixOffsetX + 6.5 * tileSize, matrixOffsetY],
//     [matrixOffsetX + 6.5 * tileSize, matrixOffsetY + 4.5 * tileSize],
//     [0, tileSize*7-tileSize/2],
//     [matrixOffsetX + 13 * tileSize, matrixOffsetY],
//     [matrixOffsetX + 13 * tileSize, matrixOffsetY + 4.5 * tileSize]
// ];

let blackGridThickness = 1;
let redBorderThickness = 5;

let playerLocation = {x: matrixOffsetX + 6.5 * tileSize, y: matrixOffsetY + tileSize};
let thumbnailLocation = {x: redBorderThickness, y: 7*tileSize};

let thumbnailScale = 0.4;
let thumbnailScale_inv = 1/thumbnailScale;
let thumbnailWidth = 7*tileSize*thumbnailScale;

let timer;

let endGame = -1;
let endScores;
let winner;

let firstPlayer;
let isSecondRound = false;

function handleInit(msg) {
    playerNumber = msg;
    console.log("handleInit: " + playerNumber);

    if (playerNumber == 0) {
        players = [];
        let player = createPlayer(thumbnailLocation.x, thumbnailLocation.y, 0);
        players.push(player);
        updateFirstPlayers();

        // socket.emit('sendGameState', gameState);
        gameState.players = players;
    }
}

function receiveGameState(msg) {
    let [receivedGameState, isNewPlayer] = msg;

    console.log("receiveGameState: " + receivedGameState);
    
    focusedPlayer = active;

    gameState = receivedGameState;

    matrix = gameState.matrix;
    players = gameState.players;
    move.ship = gameState.move.ship;
    isSecondRound = gameState.isSecondRound;
    active = gameState.activePlayer;
    gameInProgress = gameState.gameInProgress;
    indexTable = gameState.indexTable;
    endGame = gameState.endGame;

    document.getElementById("firstPlayer").value = active;

    finishGame();

    if (playerNumber == active) {
        focusedPlayer = active;
    }

    if (isNewPlayer) {
        for (var i = 0; i < players.length; i++) {
            players[i].needRefreshBuffer = true;
        }
    }

    timeleft = 0;

    currentPlayer = players[active];
    moveShip(move.ship.x, move.ship.y);
}

function handleTimeout(msg) {
    alert(msg);
}

function handleId(msg) {
    id = msg;

    if (playerNumber == active && roomId == undefined) {
        roomId = id;
        socket.emit("createRoom", roomId);
    }
    document.getElementById("roomIdDescription").innerHTML = "&ensp; My Room ID";
    document.getElementById("roomId").innerHTML = id;

    console.log("handleId: " + roomId + " Id = " + id);
}

function handleNewPlayer(msg) {
    let [playerID, nextPlayerNumber, isReconnect] = msg;
    let results;

    afterNextPlayerNumber = nextPlayerNumber+1;
    afterNextPlayerNumber %= players.length;

    if (!isReconnect && playerNumber == active) {
        console.log("playerNumber: " + playerNumber + " msg: " + msg);

        if (players[nextPlayerNumber] !== undefined) {
            results = -1;
            socket.emit("joinAttempt", [playerID, results]);
        } else if (isSecondRound) {
            results = -2;
            socket.emit("joinAttempt", [playerID, results]);
        } else {
            let player = createPlayer(thumbnailLocation.x + thumbnailWidth * players.length, thumbnailLocation.y, nextPlayerNumber);
            players.push(player);
            updateFirstPlayers();

            gameState.players = players;

            results = 0;

            socket.emit("joinAttempt", [playerID, nextPlayerNumber, roomId, results]);
            // console.log("handleNewPlayer done");
        }

        socket.emit("sendGameState", [roomId, gameState, 1]);
    } else if (isReconnect && ((nextPlayerNumber !== active && playerNumber == active) || (nextPlayerNumber == active && (playerNumber == afterNextPlayerNumber)))) {
        results = 1;

        socket.emit("joinAttempt", [playerID, nextPlayerNumber, roomId, results]);
    
        players[nextPlayerNumber].isDisconnected = false;
    
        players.forEach(function (element) {             
            element.needRefreshBuffer = true;
        });        
    
        gameState.players = players;
    
        socket.emit("sendGameState", [roomId, gameState, 0]);
    }
}

function handleError(err) {
    alert(err);
}

function handleGameProgress() {
    socket.emit("returnGameProgress", gameInProgress);
}

function handleSpectate(msg) {
    playerNumber = msg;
}

function handleLeaving(msg) {
    let [playerNumber, playerID] = msg;
    let player = players[playerNumber];

    player.isDisconnected = true;
    player.disconnectPlayerID = playerID;
    player.needRefreshBuffer = true;

    gameState.players = players;
}

function createOnlineGame() {
    // Assume game server and web server are on the same host
    let port_server = 3000;
    let url_server = location.hostname + ":" + port_server;
    
    isLocalGame = false;

    initGame(true);

    roomId = undefined;

    console.log("Connect to game server @" + url_server);
    socket = io(url_server);

    socket.on('init', handleInit);
    socket.on('timeout', handleTimeout);
    socket.on('id', handleId);
    socket.on('newPlayerJoined', handleNewPlayer);
    socket.on('receiveGameState', receiveGameState);
    socket.on('error', handleError);
    socket.on('checkGameProgress', handleGameProgress)
    socket.on('spectate', handleSpectate)
    socket.on('leaving', handleLeaving)
}

function newOnlineGame() {
    if (active == playerNumber) {
        if (roomId !== undefined) {
            initGame(false);
        } else {
            createOnlineGame();
        }

        let firstPlayer = Number(document.getElementById("firstPlayer").value);

        firstPlayer++;
        firstPlayer %= players.length;
        selectFirstPlayer(firstPlayer);

        socket.emit('sendGameState', [roomId, gameState, 0]);
    }
}

function joinGame() {
    createOnlineGame();

    roomId = document.getElementById("input").value;
    console.log("joinGame: " + roomId);
    socket.emit('join', roomId);

    if (roomId.length == 40) {
        roomId = roomId.substring(0, 20);
    }
}

function createLocalGame() {
    let firstPlayer = Number(document.getElementById("firstPlayer").value);

    document.getElementById("roomIdDescription").innerHTML = "";
    document.getElementById("roomId").innerHTML = "";

    isLocalGame = true;
    initGame(true);   

    firstPlayer++;
    firstPlayer %= players.length;
    selectFirstPlayer(firstPlayer);
}

function selectFirstPlayer(player) {
    let firstPlayer;

    if (player !== undefined) {
        firstPlayer = player;
    } else {
        firstPlayer = Number(document.getElementById("firstPlayer").value);

    }

    if (firstPlayer <= players.length-1) {
        active = firstPlayer;
        currentPlayer = players[firstPlayer]

        gameState.activePlayer = active;

        document.getElementById("firstPlayer").value = firstPlayer;

        if (!isLocalGame) {
            socket.emit('sendGameState', [roomId, gameState, 0]);
        }
    }
}

function updateFirstPlayers() {
    let firstPlayer = document.getElementById('firstPlayer');

    for (let i = 0; i < players.length; i++) {
        firstPlayer.options[i] = new Option(players[i].playerName, i);
    }
}

async function setup() {
    // Old preload code
    [ship[0], ship[1], ship[2]] = await Promise.all([
        loadImage('ship_neutral.png'),
        loadImage('ship_neutral90.png'),
        loadImage('ship_neutral-90.png')
    ]);

    [playerboard, default_tile, shell, backside_tile] = await Promise.all([
        loadImage('playerboard.png'),
        loadImage('default_tile.png'),
        loadImage('shell.png'),
        loadImage('tile_backside.jpg')
    ]);

    await loadTiles();

    var canvas = createCanvas(20 * tileSize, 10 * tileSize);

    canvas.parent("canvas-holder");

    resizeTiles();

    backside_tile.resize(tileSize, tileSize);

    timer = setInterval(function() {
        timeleft++;
    }, 1000);

    initGame(true);

    // testCalculateScore();
}

function resetPlayers(players) {
    for (let i = 0; i < players.length; i++) {
        let playerName = players[i].playerName;

        players[i] = createPlayer(thumbnailLocation.x + i * thumbnailWidth, thumbnailLocation.y, i);

        players[i].playerName = playerName;
    }

    return players;
}

function resetGamestate() {
    let matrix = [
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0],
        [0, 0, 0, 0]
    ];

    let indexTable = createIndexTable(tiles);

    let move = {
        ship: { x: undefined, y: undefined },
        tile: { x: undefined, y: undefined },
        player: { x: undefined, y: undefined }
    };

    players = resetPlayers(players);

    gameState = {
        matrix: matrix,
        indexTable: indexTable,
        players: players,
        move: move,
        isSecondRound: isSecondRound,
        endGame: -1,
        activePlayer: 0,
        gameInProgress: false
    };
}

function initGamestate() {
    players = [];

    resetGamestate();
}

function initGame(needResetPlayer) {
    xColumns = undefined;
    yRows = undefined;
    lastColumns = -1;
    lastRows = -1;
    startColumns;
    startRows;
    tileSize = 80;
    matrixOffsetX = 0;
    matrixOffsetY = 10;
    shipAngle = 0;
    offsetShip = 0;
    shipDistance = undefined;
    isMoving = false;
    isSelecting = false;
    isPlacingImg = false;
    x = undefined;
    y = undefined;
    stateMachine = 0;
    rotateImg = 0;
    boatDistance = undefined;
    shellCounter = undefined;
    isStorage = undefined;
    gameInProgress = false;
    currentPlayer = undefined;
    focusedPlayer = 0;

    timeleft = 0;

    if (needResetPlayer) {
        initGamestate();
    } else {
        resetGamestate();
    }

    matrix = gameState.matrix;
    players = gameState.players;
    move = gameState.move;
    isSecondRound = gameState.isSecondRound;
    active = gameState.activePlayer;
    gameInProgress = gameState.gameInProgress;
    indexTable = gameState.indexTable;
    endGame = gameState.endGame;

    initMatrix();

    if (needResetPlayer) {
        currentPlayer = createPlayer(thumbnailLocation.x, thumbnailLocation.y, 0);
        players.push(currentPlayer);

        if (isLocalGame) {
            numPlayers = document.getElementById("inputNumberOfPlayers").value;

            numPlayers = Math.min(maxNumPlayers, numPlayers);
            numPlayers = Math.max(minNumPlayers, numPlayers);

            for (var i = 1; i < numPlayers; i++) {
                let player = createPlayer(thumbnailLocation.x + i * thumbnailWidth, thumbnailLocation.y, i);
                players.push(player);
            }
        }

        updateFirstPlayers();
    }
}

function draw() {
    background(255);

    drawMatrix();
    // drawPlayerBoard(0, 0);
    // drawPlayerBoard(0, 400);
    
    for (var i = 0; i < players.length; i++) {
        drawPlayer(players[i]);
    }
    
    image(playerOffscreens[focusedPlayer], playerLocation.x, playerLocation.y);

    drawBacksideTile();

    drawMove();

    drawTimer();

    if (active == playerNumber && !isLocalGame) {
        drawTurn();
    }

    drawBorder();
}

function drawGuide() {
    switch (stateMachine) {
        case 0:
            document.getElementById("guide").innerHTML = "Place the ship by clicking where you want to put it around the tile matrix";
            break;
        case 1:
            document.getElementById("guide").innerHTML = "Place the ship by clicking the squares around the tile matrix";
            break;
        case 2:
            document.getElementById("guide").innerHTML = "Place the ship by clicking the squares around the tile matrix";
            break;
    }
}

function drawBacksideTile() {
    for (let i = 0, x_step = redBorderThickness, y_step = x_step; i < 5; i++) {
        image(backside_tile, playerLocation.x + i*x_step, playerLocation.y + 4.25*tileSize + i*y_step);
    }

    textSize(24);
    stroke(0);
    fill(0);
    strokeWeight(1);
    text('Tiles Remaining: ' + indexTable.length, playerLocation.x + 1.5*tileSize, playerLocation.y + 5*tileSize);
}

function createPlayer(x, y, playerNumber) {
    let player = {
        board: [
            [[-1, 0], [-1, 0], [-1, 0], [-1, 0], -2],
            [[-1, 0], [-1, 0], [-1, 0], [-1, 0], -2],
            [[-1, 0], [-1, 0], [-1, 0], [-1, 0], -2],
            [-2, [-1, 0], [-1, 0], [-1, 0], [-1, 0]]
        ],
        shell: 5,
        ship: 2,
        offset: { x: x, y: y },
        storage: { tile: undefined, x: tileSize*5 + 2*(redBorderThickness + blackGridThickness), y: 155 + tileSize },
        playerNumber: playerNumber,
        disconnectPlayerID: undefined,
        playerName: undefined,
        needRefreshBuffer: true,
        isDisconnected: false
    }
    
    if (playerNumber !== undefined) {
        player.playerName = "Player " + player.playerNumber;
    }

    return player;
}

function resizeTiles() {
    for (var i = 0; i < tiles.length; i++) {
        if (tiles[i].attribute.rotatable) {
            tiles[i].img[0].resize(tileSize, tileSize);
            tiles[i].img[1].resize(tileSize, tileSize);
            tiles[i].img[2].resize(tileSize, tileSize);
            tiles[i].img[3].resize(tileSize, tileSize);
        } else {
            tiles[i].img.resize(tileSize, tileSize);
        }
    }

    default_tile.resize(tileSize, tileSize);
}

function initMatrix() {
    for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
            matrix[i][j] = getRandomTile();
        }
    }
}

function drawMatrix() {
    drawGrid(4, 4, tileSize, matrixOffsetX, matrixOffsetY + tileSize);

    for (var i = 0; i < matrix.length; i++) {
        for (var j = 0; j < matrix.length; j++) {
            if (matrix[i][j] == -1) {
                image(default_tile, tileSize * j + tileSize, tileSize * i + matrixOffsetY);
            } else {
                if (tiles[matrix[i][j]].attribute.rotatable) {
                    image(tiles[matrix[i][j]].img[0], tileSize * j + tileSize, tileSize * i + matrixOffsetY + tileSize);
                } else {
                    image(tiles[matrix[i][j]].img, tileSize * j + tileSize, tileSize * i + matrixOffsetY + tileSize);
                }
            }
        }
    }
}

function drawBorder() {
    stroke(175)
    drawGrid(1, 4, tileSize, 0, matrixOffsetY + tileSize);
    drawGrid(1, 4, tileSize, matrixOffsetX + tileSize * 5, matrixOffsetY + tileSize);
    drawGrid(4, 1, tileSize, matrixOffsetX + tileSize, matrixOffsetY);
    drawGrid(4, 1, tileSize, matrixOffsetX + tileSize, matrixOffsetY + tileSize * 5);

    if (focusedPlayer !== active) {
        return;
    }

    let coordinates = calculateCoordinates(matrixOffsetX, matrixOffsetY, tileSize);
    let x = coordinates[0];
    let y = coordinates[1];

    if (isMoving) {
        noStroke();
        fill('#FF0000')
        square(move.ship.x * tileSize + matrixOffsetX, move.ship.y * tileSize + matrixOffsetY, tileSize);

        if (((!move.ship.x || move.ship.x == 5) && (y == move.ship.y))
            || ((!move.ship.y || move.ship.y == 5) && (x == move.ship.x))) {
            if (isInsideMatrix(x, y) && !(lastColumns == -1 && lastRows == -1)) {
                if (checkShellVolcano(x, y) >= 0) {
                    strokeWeight(5);
                    stroke('#FF0000')
                    noFill();

                    square(x * tileSize + matrixOffsetX, y * tileSize + matrixOffsetY, tileSize);
                }
            }
        }
    }

    if (isStorage) {
        strokeWeight(5);
        stroke('#FF0000')
        noFill();
        square(currentPlayer.storage.x + playerLocation.x, currentPlayer.storage.y + playerLocation.y, tileSize);
    }

    if (isDiscarding) {
        strokeWeight(5);
        stroke('#FF0000')

        line(move.player.x*tileSize + playerLocation.x, move.player.y*tileSize + playerLocation.y, move.player.x*tileSize + playerLocation.x+tileSize-1, move.player.y*tileSize + playerLocation.y+tileSize-1);
        line(move.player.x*tileSize + playerLocation.x, move.player.y*tileSize + playerLocation.y+tileSize-1, move.player.x*tileSize + playerLocation.x+tileSize-1, move.player.y*tileSize + playerLocation.y);
    }

    // if (isSelecting == true) {
    //     strokeWeight(5);
    //     stroke('#FF0000')
    //     noFill();

    //     square((move.tile.x+1)*tileSize+matrixOffsetX, (move.tile.y+1)*tileSize+matrixOffsetY, tileSize);
    // }

    if (isOnBorder(x, y, false) && !(x == lastColumns && y == lastRows) && (isLocalGame || playerNumber == active)) {
        fill('#FFFF00');
        noStroke();

        square(x * tileSize + matrixOffsetX, y * tileSize + matrixOffsetY, tileSize);
        stroke(0);
    } else {
        stroke(0);
        return;
    }
}

function drawTurn() {
    strokeWeight(0.5);
    stroke('#FF0000');
    fill('#FF0000');
    textSize(18);
    text("Your Turn", 0, tileSize);
}

function checkShellVolcano(x, y) {
    let stepX, stepY;
    let nextX = move.ship.x, nextY = move.ship.y;
    let shells = 0;

    if (!move.ship.x && y == move.ship.y) {
        stepX = 1;
        stepY = 0;
    } else if (move.ship.x == 5 && y == move.ship.y) {
        stepX = -1;
        stepY = 0;
    } else if (!move.ship.y && x == move.ship.x) {
        stepY = 1;
        stepX = 0;
    } else if (move.ship.y == 5 && x == move.ship.x) {
        stepY = -1;
        stepX = 0;
    } else {
        return 0;
    }

    for (var i = 0; i < 4; i++) {
        nextX += stepX;
        nextY += stepY;

        if (tiles[matrix[nextY - 1][nextX - 1]].attribute.volcano) {
            shells = -1;
            break;
        }

        if (nextX == x && nextY == y) {
            break;
        }

        shells++;
    }

    return shells;
}

function checkShellVolcano2(x, y) {
    var shells = 0;

    if (!move.ship.x && y == move.ship.y) {
        var count = 0;

        while (count != x) {
            if (tiles[matrix[y - 1][count]].attribute.volcano) {
                return -1;
            } else {
                count++;
                shells++;
            }
        }

    } else if (move.ship.x == 5 && y == move.ship.y) {
        var count = 3;

        while (count != x - 2) {
            if (tiles[matrix[y - 1][count]].attribute.volcano) {
                return -1;
            } else {
                count--;
                shells++;
            }
        }

    } else if (!move.ship.y && x == move.ship.x) {
        var count = 0;

        while (count != y) {
            if (tiles[matrix[count][x - 1]].attribute.volcano) {
                return -1;
            } else {
                count++;
                shells++;
            }
        }

    } else if (move.ship.y == 5 && x == move.ship.x) {
        var count = 3;

        while (count != y - 2) {
            if (tiles[matrix[count][x - 1]].attribute.volcano) {
                return -1;
            } else {
                count--;
                shells++;
            }
        }

    }

    return shells;

}

function drawPlayerBoard(board, offsetX, offsetY, buffer) {
    let startingX = offsetX;
    let startingY = offsetY;

    buffer.image(playerboard, startingX + blackGridThickness, startingY + blackGridThickness);

    for (var i = 0; i < board.length; i++) {
        for (var j = 0; j < board[0].length; j++) {
            if (board[i][j][0] !== -1 && board[i][j] !== -2) {
                if (tiles[board[i][j][0]].attribute.rotatable) {
                    buffer.image(tiles[board[i][j][0]].img[board[i][j][1]], tileSize * j + offsetX, tileSize * i + offsetY);
                } else {
                    buffer.image(tiles[board[i][j][0]].img, tileSize * j + offsetX, tileSize * i + offsetY);
                }
            }
        }
    }

    drawGrid(5, 4, tileSize, startingX + blackGridThickness/2, startingY + blackGridThickness/2, buffer);
}

function drawPlayer(player) {
    let buffer = playerOffscreens[player.playerNumber];

    if (buffer == undefined) {
        buffer = createGraphics(7*tileSize, 4.5*tileSize);
        playerOffscreens[player.playerNumber] = buffer;
    }

    if (player.needRefreshBuffer) {
        buffer.background(255);

        let storageImg = player.storage.tile;

        drawPlayerBoard(player.board, 0, 0, buffer);

        buffer.textSize(24);
        buffer.stroke(0);
        buffer.fill(0);
        buffer.text('Shells: ' + player.shell, player.storage.x, 0 + tileSize);
        buffer.text('Ships: ' + player.ship, player.storage.x, 0 + 1.5 * tileSize);

        buffer.text(player.playerName, player.storage.x, 0 + tileSize/2);

        if (endGame == active) {
            buffer.text('Points: ' + endScores[player.playerNumber], player.storage.x, 0 + 2 * tileSize);

            winner.forEach(function(element) {
                if (element.playerNumber == player.playerNumber) {
                    buffer.text(String.fromCharCode(0x2705), player.storage.x, 0 + 2.5 * tileSize);
                    return;
                }
            });
        }
        
        if (player.isDisconnected) {
            buffer.text("Disconnected", player.storage.x, 0 + 2 * tileSize);
        }

        if (!isStorage) {
            buffer.strokeWeight(redBorderThickness);
            buffer.stroke('#FFFF00');
            buffer.noFill();

            buffer.square(player.storage.x, player.storage.y, tileSize);
        }
        
        buffer.textSize(21);
        buffer.stroke(0);
        buffer.fill(0);
        buffer.strokeWeight(1);

        buffer.text('Storage', player.storage.x + redBorderThickness/2 + blackGridThickness, player.storage.y + 0.5 * tileSize + redBorderThickness);

        if (storageImg !== undefined) {
            if (tiles[storageImg].attribute.rotatable) {
                buffer.image(tiles[storageImg].img[0], player.storage.x, player.storage.y);
            } else {
                buffer.image(tiles[storageImg].img, player.storage.x, player.storage.y);
            }
        }

        player.needRefreshBuffer = false;
    }

    push();

    translate(player.offset.x, player.offset.y);
    scale(thumbnailScale);

    // Draw offscreen buffer to canvas
    image(buffer, 0, 0);

    pop();

    if (active == player.playerNumber) {
        strokeWeight(redBorderThickness);
        stroke('#FF0000')
        noFill();

        rect(player.offset.x, player.offset.y, thumbnailScale * tileSize * 5, thumbnailScale * tileSize * 4);
    }

    if (player.playerNumber == focusedPlayer) {
        strokeWeight(redBorderThickness);
        stroke('#0000FF')
        fill('#0000FF')
        rect(players[focusedPlayer].offset.x + ((5-2)/2 * tileSize * thumbnailScale), players[focusedPlayer].offset.y + 4.5 * tileSize * thumbnailScale, thumbnailScale * tileSize * 2, (thumbnailScale * tileSize)/10);
        
        if (player.isDisconnected) {
            document.getElementById("rejoinCodeDescription").innerHTML = "Rejoin code for " + player.playerName + ": ";
            document.getElementById("rejoinCode").innerHTML = roomId + player.disconnectPlayerID;
        } else {
            document.getElementById("rejoinCodeDescription").innerHTML = "";
            document.getElementById("rejoinCode").innerHTML = "";
        }
    }
}

function namePlayer() {
    if (!isLocalGame) {
        playerName = document.getElementById("inputName").value;
        gameState.players[playerNumber].playerName = playerName
        gameState.players[playerNumber].playerNumber = playerNumber

        socket.emit('sendGameState', [roomId, gameState, 0]);
    }
}

function drawGrid(col, row, size, x, y, buffer) {
    if (col < 1 || row < 1) {
        return;
    }

    if (buffer == undefined) {
        strokeWeight(blackGridThickness);
        stroke(0);
    
        for (var j = 0; j <= row; j++) {
            line(x, j * size + y, col * size + x, j * size + y);
        }
    
        for (var i = 0; i <= col; i++) {
            line(i * size + x, y, i * size + x, row * size + y);
        }
    } else {
        buffer.strokeWeight(blackGridThickness);
        buffer.stroke(0);

        for (var j = 0; j <= row; j++) {
            buffer.line(x, j * size + y, col * size + x, j * size + y);
        }

        for (var i = 0; i <= col; i++) {
            buffer.line(i * size + x, y, i * size + x, row * size + y);
        }
    }
}

let TOP = 0;
let MIDDLE_VERTICAL = 1;
let BOTTOM = 2;
let LEFT = 3;
let MIDDLE_HORIZONTAL = 4;
let RIGHT = 5;
let ISLAND = 6;
let WATER = 6;
let END;
let VOLCANO = 7;

let typeTable = {
    "top": TOP,
    "middle_vertical": MIDDLE_VERTICAL,
    "bottom": BOTTOM,
    "left": LEFT,
    "left_b": LEFT,
    "middle_horizontal": MIDDLE_HORIZONTAL,
    "right": RIGHT,
    "island": ISLAND,
    "water": WATER,
    "water_b": WATER,
    "water_c": WATER,
    "end": END,
    "volcano": VOLCANO
};

function getType(type) {
    return typeTable[type];
}

async function loadTiles() {
    let rotatable = false;
    let img;
    // files = loadStrings('islands/tile_islands.txt');

    for (var i = 0; i < files.length; i++) {
        let imageInfo = [];

        imageInfo = files[i].split(/\s/);

        let type = imageInfo[0].split("\-", 1);

        if (/^end/.test(imageInfo[0])) {
            fields = imageInfo[0].split(/\./);

            img = await Promise.all([
                  loadImage('island_tiles_1/' + imageInfo[0]),
                  loadImage('island_tiles_1/' + fields[0] + '_90.' + fields[1]),
                  loadImage('island_tiles_1/' + fields[0] + '_180.' + fields[1]),
                  loadImage('island_tiles_1/' + fields[0] + '_270.' + fields[1])
            ]);

            rotatable = true;

            if (Number(imageInfo[5])) {
                END = 5;
            } else {
                END = 2;
            }

            typeTable["end"] = END;
        } else {
            // let img = loadImage('islands/' + imageInfo[0]);
            img = await loadImage('island_tiles_1/' + imageInfo[0]);
        }

        let tileCount = Number(imageInfo[7]);

        let island = {
            img: img,
            attribute: {
                type: getType(type),
                tree: Number(imageInfo[1]),
                hut: Number(imageInfo[2]),
                shell: Number(imageInfo[3]),
                ship: Number(imageInfo[4]),
                lei: Number(imageInfo[5]),
                volcano: Number(imageInfo[6]),
                count: tileCount,
                rotatable: rotatable
            }
        }

        tiles.push(island);
        totalNumTiles += tileCount;

        rotatable = false;
    }
}

function createIndexTable(totalTiles) {
    let tableOfIndex = [];

    for (var i = 0; i < totalTiles.length; i++) {
        for (var j = 0; j < totalTiles[i].attribute.count; j++) {
            tableOfIndex.push(i);
        }
    }

    return tableOfIndex;
}

function isOnBorder(x, y, checkOffset) {
    if ((x == 0 || x == 5) && (y == 0 || y == 5)) {
        return false;
    } else if (((x == 0 || x == 5) && (y > 0 && y < 5))
        || ((y == 0 || y == 5) && (x > 0 && x < 5))) {
        if (checkOffset) {
            if (x == 0) {
                offsetShip = 1;
            } else if (y == 0) {
                offsetShip = 2;
            } else {
                offsetShip = 0;
            }
        }

        return true;
    }

    return false;
}

function isInsideMatrix(x, y) {
    if (x > 0 && x < 5 && y > 0 && y < 5) {
        return true;
    } else if ((x == 0 || x == 5) && (y == 0 || y == 5)) {
        return false;
    }

    return false;
}

function isInsidePlayerBoard(x, y) {
    if (x >= 0 && x <= 4 && y >= 0 && y <= 3) {
        return true;
    }

    return false;
}

function isInsideStorage(x, y) {
    if ((currentPlayer.storage.x + playerLocation.x <= x && x <= currentPlayer.storage.x + tileSize + playerLocation.x)
    && (currentPlayer.storage.y + playerLocation.y <= y && y <= currentPlayer.storage.y + 2 * tileSize + playerLocation.y)) {
        return true;
    }

    return false;
}

function isInsideThumbnail(x, y) {
    for (let i = 0; i < players.length; i++) {
        if ((players[i].offset.x <= x && x < players[i].offset.x + thumbnailWidth)
        && (players[i].offset.y <= y && y < players[i].offset.y + thumbnailWidth)) {
            return i;
        }
    }

    return -1;
}

function calculateCoordinates(xOffset, yOffset, size) {
    let relativeX = mouseX - xOffset;
    let relativeY = mouseY - yOffset;

    let xColumns = Math.floor(relativeX / size);
    let yRows = Math.floor(relativeY / size);

    return [xColumns, yRows]
}

function mousePressed() {
    let n = isInsideThumbnail(mouseX, mouseY);
        
    focusedPlayer = n>=0 ? n : focusedPlayer;

    if ((isLocalGame || playerNumber == active) && focusedPlayer == active && endGame !== active) {
        let coordinates = calculateCoordinates(matrixOffsetX, matrixOffsetY, tileSize);
        xColumns = coordinates[0];
        yRows = coordinates[1];

        let playerCoordinates = calculateCoordinates(playerLocation.x, playerLocation.y, tileSize);
        playerXColumns = playerCoordinates[0];
        playerYRows = playerCoordinates[1];

        if (isInsideMatrix(xColumns, yRows) && !(lastColumns == -1 && lastRows == -1) && isMoving) {
            if (((!move.ship.x || move.ship.x == 5) && (yRows !== move.ship.y)) ||
                ((!move.ship.y || move.ship.y == 5) && (xColumns !== move.ship.x))) {
                return;
            }

            move.tile.x = xColumns - 1;
            move.tile.y = yRows - 1;
            move.player.x = undefined;
            move.player.y = undefined;
            rotateImg = 0;
            isStorage = false;

            isSelecting = true;
        } else if (isOnBorder(xColumns, yRows, false)) {
            move.ship.x = xColumns;
            move.ship.y = yRows;
            move.tile.x = undefined;
            move.tile.y = undefined;
            move.player.x = undefined;
            move.player.y = undefined;
            rotateImg = 0;
            isStorage = false;

            stateMachine = 0;

            isMoving = true;
        } else if (isInsidePlayerBoard(playerXColumns, playerYRows)) {
            if (currentPlayer.board[playerYRows][playerXColumns][0] == -1) {
                move.player.x = playerXColumns;
                move.player.y = playerYRows;

                stateMachine = 2;

                isPlacingImg = true;

                isDiscarding = false;

                if (move.tile.x !== undefined && move.tile.y !== undefined) {
                    isStorage = false;
                }
            } else if (currentPlayer.board[playerYRows][playerXColumns][0] >= 0) {
                move.tile.x = undefined;
                move.tile.y = undefined;

                move.player.x = playerXColumns;
                move.player.y = playerYRows;

                stateMachine = 3;

                isDiscarding = true;

                isStorage = false;
            }
        }
        
        // if (currentPlayer.storage.tile !== undefined && isInsideStorage(mouseX, mouseY)) {
        //     isStorage = false;

        //     placingStorage = currentPlayer.storage.tile;
        // }

        if (isInsideStorage(mouseX, mouseY)) {
            if (currentPlayer.storage.tile !== undefined) {
                move.tile.x = undefined;
                move.tile.y = undefined;
                move.player.x = undefined;
                move.player.y = undefined;
                rotateImg = 0;

                isStorage = true;
            } else if ((move.tile.x !== undefined && move.tile.y !== undefined) && 
                    currentPlayer.storage.tile == undefined) {

                move.player.x = undefined;
                move.player.y = undefined;
                rotateImg = 0;

                isStorage = true;

                stateMachine = 1;
            }
        }
    }
}

function calculateShipDistance(startRows, startColumns, endRows, endColumns) {
    let startKey, endKey, distance;

    startKey = Number('' + startRows + startColumns);
    endKey = Number('' + endRows + endColumns);

    startingIndex = unwrapBorder[startKey];
    endingIndex = unwrapBorder[endKey];

    if (endingIndex - startingIndex < 0) {
        distance = endingIndex - startingIndex + 16;
    } else {
        distance = endingIndex - startingIndex;

        if (distance == 0) {
            distance = 16;
        }
    }

    return distance;
}

function moveShip(x, y) {
    if (lastColumns == -1 && lastRows == -1) {
        lastColumns = move.ship.x;
        lastRows = move.ship.y;
    } else {
        boatDistance = calculateShipDistance(lastRows, lastColumns, move.ship.y, move.ship.x);
        lastRows = move.ship.y;
        lastColumns = move.ship.x;
    }

    if (!lastColumns) {
        shipAngle = 2;
    } else if (lastColumns == 5) {
        shipAngle = 1;
    } else if (!lastRows) {
        shipAngle = 0;
    } else {
        shipAngle = 0;
    }

    isMoving = false;
    isOnBorder(lastColumns, lastRows, true);
}

function getRandomTile() {
    let tile = -1;
    let randomNumber = Math.floor(Math.random() * indexTable.length)
    let randomIndex = indexTable[randomNumber];

    if (indexTable.length) {
        tile = randomIndex;

        indexTable.splice(randomNumber, 1)
    }

    return tile;
}

function drawShip() {
    if (offsetShip == 1) {
        image(ship[shipAngle], lastColumns * tileSize + matrixOffsetX + 40, lastRows * tileSize + matrixOffsetY + 20);
    } else if (offsetShip == 2) {
        image(ship[shipAngle], lastColumns * tileSize + matrixOffsetX + 20, lastRows * tileSize + matrixOffsetY + 40);
    } else {
        image(ship[shipAngle], lastColumns * tileSize + matrixOffsetX + 20, lastRows * tileSize + matrixOffsetY + 20);
    }
}

function drawTimer() {
    let minutes = Math.floor(timeleft/60);
    let seconds = timeleft - minutes*60;

    if (seconds<10) {
        seconds = "0" + seconds;
    }

    if (minutes<10) {
        minutes = "0" + minutes;
    }

    textSize(32);
    stroke(0);
    strokeWeight(1);
    fill(0);

    text(minutes, matrixOffsetX + tileSize*5 + 5*redBorderThickness, matrixOffsetY+tileSize/2);
    text(":" + seconds, matrixOffsetX + tileSize*5.75, matrixOffsetY+tileSize/2);
}

function drawMove() {
    if ((move.ship.x !== undefined && move.ship.x !== undefined) || isStorage) {
        drawShip();
    }

    if (focusedPlayer !== active) {
        return;
    }

    if (move.tile.x !== undefined && move.tile.x !== undefined) {
        if (checkShellVolcano(move.tile.x + 1, move.tile.y + 1) >= 0) {
            strokeWeight(5);
            stroke('#FF0000')
            noFill();

            square((move.tile.x + 1) * tileSize + matrixOffsetX, (move.tile.y + 1) * tileSize + matrixOffsetY, tileSize);

            if (move.player.x !== undefined && move.player.x !== undefined) {
                if (tiles[matrix[move.tile.y][move.tile.x]].attribute.rotatable) {
                    image(tiles[matrix[move.tile.y][move.tile.x]].img[rotateImg], tileSize * move.player.x + playerLocation.x + blackGridThickness, tileSize * move.player.y + playerLocation.y + blackGridThickness);
                } else {
                    image(tiles[matrix[move.tile.y][move.tile.x]].img, tileSize * move.player.x + playerLocation.x + blackGridThickness, tileSize * move.player.y + playerLocation.y + blackGridThickness);
                }
            }

            if (isStorage) {
                let storage = tiles[matrix[move.tile.y][move.tile.x]];
    
                if (storage.attribute.rotatable) {
                    image(storage.img[rotateImg], currentPlayer.storage.x + playerLocation.x, currentPlayer.storage.y + playerLocation.y);
                } else {
                    image(storage.img, currentPlayer.storage.x + playerLocation.x, currentPlayer.storage.y + playerLocation.y);
                }
            }
        }

    } else if (isStorage) {
        let storage = tiles[currentPlayer.storage.tile];

        if (move.player.x !== undefined && move.player.x !== undefined) {
            if (storage.attribute.rotatable) {
                image(storage.img[rotateImg], tileSize * move.player.x + playerLocation.x, tileSize * move.player.y + playerLocation.y);
            } else {
                image(storage.img, tileSize * move.player.x + playerLocation.x, tileSize * move.player.y + playerLocation.y);
            }
        }
    }
}

function isLegalMove() {
    let ret = true;
    let distance = calculateShipDistance(lastRows, lastColumns, move.ship.y, move.ship.x);
    let cost = checkShellVolcano(move.tile.x + 1, move.tile.y + 1);

    if (distance > currentPlayer.ship) {
        if (currentPlayer.shell >= distance - currentPlayer.ship) {
            shellCounter = currentPlayer.ship - distance;
        } else {
            ret = false;
        }
    } else if (cost > currentPlayer.shell) {
        ret = false;
    }

    if (currentPlayer.ship + currentPlayer.shell < distance + cost) {
        ret = false;
    }

    return ret;
}

function confirmMove() {
    if (focusedPlayer !== active) {
        return;
    }

    if (gameInProgress) {
        if (isLegalMove()) {
            if (endGame !== active) {
                switch (stateMachine) {
                    case 0:
                        if (!window.confirm("Are you sure you want to move the ship without taking or discarding a tile?")) {
                            return;
                        }

                        if (shellCounter !== undefined) {
                            currentPlayer.shell += shellCounter;
                        }

                        moveShip(xColumns, yRows);
                        break;
                    
                    case 1:
                        if (!window.confirm("Are you sure you want to put a tile in your storage?")) {
                            return;
                        }

                        if (currentPlayer.storage.tile == undefined && isStorage !== undefined) {
                            if (shellCounter == undefined) {
                                currentPlayer.shell += -checkShellVolcano(move.tile.x + 1, move.tile.y + 1);
                            } else {
                                currentPlayer.shell += -checkShellVolcano(move.tile.x + 1, move.tile.y + 1) + shellCounter;
                            }

                            moveShip(move.ship.x, move.ship.y);
                            currentPlayer.storage.tile = matrix[move.tile.y][move.tile.x];

                            matrix[move.tile.y][move.tile.x] = getRandomTile();
                        } else {
                            alert("There is already a tile in the storage!");
                            return;
                        }
                        break;

                    case 2:
                        if (isStorage) {
                            if (!window.confirm("Are you sure you want to take a tile from your storage and put it on your board?")) {
                                return;
                            }

                            let storageImg = tiles[currentPlayer.storage.tile];

                            currentPlayer.ship += storageImg.attribute.ship;
                            currentPlayer.shell += storageImg.attribute.shell;

                            currentPlayer.board[move.player.y][move.player.x][0] = currentPlayer.storage.tile;
                            
                            if (tiles[currentPlayer.board[move.player.y][move.player.x][0]].attribute.rotatable) {
                                currentPlayer.board[move.player.y][move.player.x][1] = rotateImg;
                            }

                            moveShip(move.ship.x, move.ship.y);

                            currentPlayer.storage.tile = undefined;
                        } else {
                            currentPlayer.ship += tiles[matrix[move.tile.y][move.tile.x]].attribute.ship;

                            if (shellCounter == undefined) {
                                currentPlayer.shell += tiles[matrix[move.tile.y][move.tile.x]].attribute.shell - checkShellVolcano(move.tile.x + 1, move.tile.y + 1);
                            } else {
                                currentPlayer.shell += tiles[matrix[move.tile.y][move.tile.x]].attribute.shell - checkShellVolcano(move.tile.x + 1, move.tile.y + 1) + shellCounter;
                            }
                            
                            if (placingStorage == undefined) {
                                currentPlayer.board[move.player.y][move.player.x][0] = matrix[move.tile.y][move.tile.x];
                            } else {
                                currentPlayer.board[move.player.y][move.player.x][0] = placingStorage;
                                placingStorage = undefined;
                            }

                            if (tiles[currentPlayer.board[move.player.y][move.player.x][0]].attribute.rotatable) {
                                currentPlayer.board[move.player.y][move.player.x][1] = rotateImg;
                            }

                            moveShip(move.ship.x, move.ship.y);
                            matrix[move.tile.y][move.tile.x] = getRandomTile();
                        }

                        break;
                        
                    default:
                        if (!window.confirm("Are you sure you want to discard a tile from your board?")) {
                            return;
                        }

                        currentPlayer.ship -= tiles[currentPlayer.board[move.player.y][move.player.x][0]].attribute.ship

                        currentPlayer.board[move.player.y][move.player.x][0] = -1;
                        currentPlayer.board[move.player.y][move.player.x][1] = 0;

                        moveShip(move.ship.x, move.ship.y);

                        isDiscarding = false;
                }

                if (endGame == -1) {
                    checkGameEnd(currentPlayer.board);
                }

                // console.log("Player " + active + "'s score is " + calculateScore(currentPlayer))

                currentPlayer.needRefreshBuffer = true;

                active++;
                active %= players.length;
                currentPlayer = players[active];

                gameState.activePlayer = active;
                
                if (!isSecondRound && active == 0) {
                    isSecondRound = true;
                    gameState.isSecondRound = isSecondRound
                }

                if (!isLocalGame) {
                    if (endGame == active) {
                        gameInProgress = false;
                        gameState.gameInProgress = gameInProgress;
                        
                        isSecondRound = false;
                        gameState.isSecondRound = isSecondRound;
                    }
    
                    socket.emit('sendGameState', [roomId, gameState, 0]);
                } else {
                    focusedPlayer = active;
                }

                isSelecting = false;
                isPlacingImg = false;
                isStorage = false;

                move.tile.x = undefined;
                move.tile.y = undefined;

                move.player.x = undefined;
                move.player.y = undefined;

                shellCounter = undefined;

                rotateImg = 0;
                
                timeleft = 0;

                finishGame();
            }
        } else {
            alert("Not enough ships and shells!");
        }
    } else {
        if (shellCounter !== undefined) {
            currentPlayer.shell += shellCounter;
        }

        moveShip(xColumns, yRows);
                
        active++;
        active %= players.length;
        currentPlayer = players[active];
        gameInProgress = true;

        gameState.activePlayer = active;
        gameState.gameInProgress = gameInProgress;
        
        timeleft = 0;

        if (!isLocalGame) {
            socket.emit('sendGameState', [roomId, gameState, 0]);
        } else {
            focusedPlayer = active;
        }
    }
}

function rotateTileC() {
    rotateImg++;
    rotateImg %= 4;
}

function rotateTileCC() {
    rotateImg--;

    if (rotateImg < 0) {
        rotateImg = 3;
    }
}

// function copyID() {
//     var copyID = document.getElementById("roomId");
  
//     copyID.select();
//     copyID.setSelectionRange(0, 99999);
  
//     navigator.clipboard.writeText(copyID.value);
// }

function testCalculateScore(boardNum) {
    let tests = [

    { board: [
        [[42, 0], [43, 0], [-1, 0], [33, 0], -2],
        [[24, 0], [6,  0], [43, 0], [41, 0], -2],
        [[3,  0], [5,  0], [1,  0], [27, 0], -2],
        [-2, [11, 0], [13, 0], [23, 0], [32, 0]]],
      result: 28
    },

    { board: [
        [[39, 0], [16, 0], [32, 0], [40, 0], -2],
        [[24, 0], [47, 0], [46, 0], [5,  0], -2],
        [[4,  0], [46, 0], [14, 0], [28, 0], -2],
        [-2, [17, 0], [23, 0], [22, 0], [31, 0]]],
        result: 37
    },

    { board: [
        [[42, 0], [18, 0], [22, 0], [30, 0], -2],
        [[25, 0], [6,  1], [22, 0], [29, 0], -2],
        [[5,  0], [37, 0], [14, 0], [35, 0], -2],
        [-2, [7, 1], [9, 0], [46, 0], [46, 0]]],
        result: 46
    },

    // 39
    { board: [
        [[18, 0], [23, 0], [30, 0], [41, 0], -2],
        [[-1, 0], [14, 0], [32, 0], [43, 0], -2],
        [[1,  0], [7,  2], [33, 0], [24, 0], -2],
        [-2, [12, 0], [12, 0], [4, 0], [10, 0]]],
        result: 39
    },

    { board: [
        [[6,  0], [46, 0], [46, 0], [22, 0], -2],
        [[49, 0], [18, 0], [3,  0], [6,  0], -2],
        [[5,  0], [5,  0], [25, 0], [4,  0], -2],
        [-2, [14, 0], [6, 0], [40, 0], [23, 0]]],
        result: -13
    },
    
    { board: [
        [[15, 0], [10, 0], [37, 0], [22, 0], -2],
        [[30, 0], [36, 0], [7,  0], [9,  0], -2],
        [[42, 0], [45, 0], [5,  0], [23, 0], -2],
        [-2, [16, 0], [46, 0], [39, 0], [35, 0]]],
        result: -10
    }

    ];

    if (boardNum == undefined) {
        for (let i = 0; i < tests.length; i++) {
            let score = calculateScore(tests[i].board)[0];

            if (score != tests[i].result) {
                console.error("Test " + i + ": " + "score = " + score + ", expected result = " + tests[i].result)
            }
        }
    } else {
        let score = calculateScore(tests[boardNum].board)[0];

        if (score != tests[boardNum].result) {
            console.error("Test " + boardNum + ": " + "score = " + score + ", expected result = " + tests[boardNum].result)
        }
    }

    console.info("Test finished!");

    // console.log("Score for board 5: " + calculateScore(board5) + " Score for board 6: " + calculateScore(board6));
}

function calculateEndScore() {
    let scores = [];
    let winner = [];
    let mostShells;
    let mostPoints = -17;

    for (let i = 0; i < players.length; i++) {
        let [score, shipCountAdjustment] = calculateScore(players[i].board);

        players[i].ship -= shipCountAdjustment;
        scores.push(score);
    }

    [scores, mostShells] = calculateShipShellScore(scores);

    for (let i = 0; i < scores.length; i++) {
        if (scores[i] > mostPoints) {
            mostPoints = scores[i];
            winner = [];
            winner.push(players[i]);
        } else if (scores[i] == mostPoints && players[i].shell == mostShells) {
            winner.push(players[i]);
        }
    }
    return [winner, scores];
}

function changeRotationType(tile) {
    let type;

    if (tiles[tile[0]].attribute.lei) {
        switch (tile[1]) {
            case 1:
                type = 2;
                break;
            case 2:
                type = 3;
                break;
            case 3:
                type = 0;
                break;
        }
    } else {
        switch (tile[1]) {
            case 1:
                type = 3;
                break;
            case 2:
                type = 0;
                break;
            case 3:
                type = 5;
                break;
        }
    }

    return type;
}

function calculateShipShellScore(scores) {
    let mostShips = 0;
    let mostShipPlayers = [];
    let mostShells = -1;
    let mostShellPlayers = [];

    for (let i = 0; i < players.length; i++) {
        if (players[i].shell > mostShells) {
            mostShells = players[i].shell;
            mostShellPlayers = [];
            mostShellPlayers.push(i);
        } else if (players[i].shell == mostShells) {
            mostShellPlayers.push(i);
        }

        if (players[i].ship > mostShips) {
            mostShips = players[i].ship;
            mostShipPlayers = [];
            mostShipPlayers.push(i);
        } else if (players[i].ship == mostShips) {
            mostShipPlayers.push(i);
        }
    }

    for (let i = 0; i < mostShellPlayers.length; i++) {
        scores[mostShellPlayers[i]] += mostShells;
    }

    for (let i = 0; i < mostShipPlayers.length; i++) {
        scores[mostShipPlayers[i]] += mostShips;
    }

    return [scores, mostShells];
}

function calculateScore(board) {
    let score = 0;
    let fullIsland = [];
    let shipCountAdjustment = 0;

    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            let isHut = false;
            let islandScore = 0;

            if (board[i][j][0] == -1) {
                score-=(fullIsland.length+1);

                for (let x = 0; x < fullIsland.length; x++) {
                    shipCountAdjustment += fullIsland[x].attribute.ship;
                }

                fullIsland = [];
            } else if (board[i][j] !== -2) {
                let tile = tiles[board[i][j][0]];
                let type = tile.attribute.type;
                
                if (board[i][j][1]) {
                    type = changeRotationType(board[i][j]);
                }

                if ((type == 3 && !fullIsland.length) || (type == 4 && (fullIsland.length == 1 || fullIsland.length == 2))) {
                    fullIsland.push(tile);
                } else if (type == 5 && (fullIsland.length == 1 || fullIsland.length == 2 || fullIsland.length == 3)) {                    
                    islandScore += tile.attribute.tree;

                    for (let x = 0; x < fullIsland.length; x++) {
                        islandScore += fullIsland[x].attribute.tree;

                        if (fullIsland[x].attribute.hut || tile.attribute.hut) {
                            isHut = true;
                        }
                    }

                    if (isHut) {
                        islandScore *= 2;
                    } else if (fullIsland.length == 1 && fullIsland[0].attribute.lei && tile.attribute.lei) {
                        islandScore += 10;
                    }

                    score += islandScore;

                    fullIsland = [];
                } else if (type == 6) {
                    if (fullIsland.length) {
                        score-=fullIsland.length;

                        for (let x = 0; x < fullIsland.length; x++) {
                            shipCountAdjustment += fullIsland[x].attribute.ship;
                        }
    
                        fullIsland = [];
                    }

                    score += tile.attribute.tree;
                } else if (type == 3 && fullIsland.length) {
                    score-=fullIsland.length;
                    
                    for (let x = 0; x < fullIsland.length; x++) {
                        shipCountAdjustment += fullIsland[x].attribute.ship;
                    }

                    fullIsland = [];
                    fullIsland.push(tile);
                } else if ((type == 4 || type == 5) && !fullIsland.length) {
                    score--;

                    shipCountAdjustment += tile.attribute.ship;
                } else if (type <= 2 && fullIsland.length) {
                    score-=fullIsland.length;

                    for (let x = 0; x < fullIsland.length; x++) {
                        shipCountAdjustment += fullIsland[x].attribute.ship;
                    }

                    fullIsland = [];
                }
            }
        }

        if (fullIsland.length) {
            score-=fullIsland.length;

            for (let x = 0; x < fullIsland.length; x++) {
                shipCountAdjustment += fullIsland[x].attribute.ship;
            }
        }

        fullIsland = [];
    }

    for (let i = 0; i < board[0].length; i++) {
        for (let j = 0; j < board.length; j++) {
            let isHut = false;
            let islandScore = 0;

            if (board[j][i][0] == -1) {
                score-=fullIsland.length;

                for (let x = 0; x < fullIsland.length; x++) {
                    shipCountAdjustment += fullIsland[x].attribute.ship;
                }

                fullIsland = [];
            } else if (board[j][i] !== -2) {
                let tile = tiles[board[j][i][0]];
                let type = tile.attribute.type;

                if (board[j][i][1]) {
                    type = changeRotationType(board[j][i]);
                }

                if ((!type && !fullIsland.length) || (type == 1 && (fullIsland.length == 1 || fullIsland.length == 2))) {
                    fullIsland.push(tile);
                } else if (type == 2 && (fullIsland.length == 1 || fullIsland.length == 2 || fullIsland.length == 3)) {                    
                    islandScore += tile.attribute.tree;

                    for (let x = 0; x < fullIsland.length; x++) {
                        islandScore += fullIsland[x].attribute.tree;

                        if (fullIsland[x].attribute.hut || tile.attribute.hut) {
                            isHut = true;
                        }
                    }

                    if (isHut) {
                        islandScore *= 2;
                    } else if (fullIsland.length == 1 && fullIsland[0].attribute.lei && tile.attribute.lei) {
                        islandScore += 10;
                    }

                    score += islandScore;

                    fullIsland = [];
                } else if (type == 0 && fullIsland.length) {
                    score-=fullIsland.length;

                    for (let x = 0; x < fullIsland.length; x++) {
                        shipCountAdjustment += fullIsland[x].attribute.ship;
                    }

                    fullIsland = [];
                    fullIsland.push(tile);
                } else if ((type == 1 || type == 2) && !fullIsland.length) {
                    score--;

                    shipCountAdjustment += tile.attribute.ship;
                } else if ((type >= 3 && type <= 5) && fullIsland.length) {
                    score-=fullIsland.length;

                    for (let x = 0; x < fullIsland.length; x++) {
                        shipCountAdjustment += fullIsland[x].attribute.ship;
                    }

                    fullIsland = [];
                } else if (type == 6 && fullIsland.length) {
                    score-=fullIsland.length;

                    for (let x = 0; x < fullIsland.length; x++) {
                        shipCountAdjustment += fullIsland[x].attribute.ship;
                    }

                    fullIsland = [];
                }
            }
        }

        if (fullIsland.length) {
            score-=fullIsland.length;

            for (let x = 0; x < fullIsland.length; x++) {
                shipCountAdjustment += fullIsland[x].attribute.ship;
            }
        }
        
        fullIsland = [];
    }

    return [score, shipCountAdjustment];
}

function checkGameEnd(board) {
    for (let i = 0; i < board.length; i++) {
        for (let j = 0; j < board[i].length; j++) {
            if (board[i][j][0] == -1) {
                return;
            }
        }
    }

    endGame = active;

    if (!isLocalGame) {
        gameState.endGame = endGame;
    }
}

function finishGame() {
    if (endGame == active) {
        [winner, endScores] = calculateEndScore();

        for (let i = 0; i < players.length; i++) {
            players[i].needRefreshBuffer = true;
        }
    }
}

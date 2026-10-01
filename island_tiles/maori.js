let tiles = [];
let matrix = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0]
];

let unwrapBorder = { 01: 0, 02: 1, 03: 2, 04: 3, 15: 4, 25: 5, 35: 6, 45: 7, 54: 8, 53: 9,
                        52: 10, 51: 11, 40: 12, 30: 13, 20: 14, 10: 15};

let ship = [];

let files = [
    "i0-0-0-0-0-0-0-1.jpeg 0 0 0 0 0 0 1",
    "i10-0-0-0-0-0-0-4.jpeg 0 0 0 0 0 0 1",
    "i1-0-0-0-0-0-0-2.jpeg 0 0 0 0 0 0 1",
    "i11-0-0-0-0-0-0-2.jpeg 0 0 0 0 0 0 1",
    "i12-0-0-0-0-0-0-3.jpeg 0 0 0 0 0 0 1",
    "i13-0-0-0-0-0-0-5.jpeg 0 0 0 0 0 0 1",
    "i14-0-0-0-0-0-0-5.jpeg 0 0 0 0 0 0 1",
    "i15-0-0-0-0-0-0-2.jpeg 0 0 0 0 0 0 1",
    "i16-0-0-0-0-0-0-1.jpeg 0 0 0 0 0 0 1",
    "i17-0-0-0-0-0-0-1.jpeg 0 0 0 0 0 0 1",
    "i18-0-0-0-0-0-0-3.jpeg 0 0 0 0 0 0 1",
    "i19-0-0-0-0-0-0-5.jpeg 0 0 0 0 0 0 1",
    "i2-0-0-0-0-0-0-1.jpeg 0 0 0 0 0 0 1",
    "i3-0-0-0-0-0-0-4.jpeg 0 0 0 0 0 0 1",
    "i4-0-0-0-0-0-0-3.jpeg 0 0 0 0 0 0 1",
    "i5-0-0-0-0-0-0-1.jpeg 0 0 0 0 0 0 1",
    "i6-0-0-0-0-0-0-1.jpeg 0 0 0 0 0 0 1",
    "i7-0-0-0-0-0-0-6.jpeg 0 0 0 0 0 0 1",
    "i8-0-0-0-0-0-0-4.jpeg 0 0 0 0 0 0 1",
    "i9-0-0-0-0-0-0-1.jpeg 0 0 0 0 0 0 1"
];

let default_tile;
let playerboard;

let xColumns;
let yRows;
let lastColumns = -1;
let lastRows = -1;
let startColumns;
let startRows;
let temporaryColumns;
let temporaryRows;
let canvasOffsetX;
let canvasOffsetY;
let totalNumTiles = 0;
let shipAngle = 0;
let offsetShip = 0;
let shipDistance;
let confirmMove = false;

function preload() {
    ship.push(loadImage('ship_neutral.png'));
    ship.push(loadImage('ship_neutral90.png'));
    ship.push(loadImage('ship_neutral-90.png'));

    playerboard = loadImage('playerboard.png');
    default_tile = loadImage('default_tile.png');

    loadTiles();
}

function setup() {
    createCanvas(windowWidth, windowHeight+4);

    initMatrix();
}

function draw() {
    background(255);
    
    drawShip();
    drawMatrix();
    drawBorder();
    drawPlayerBoard(0, 0);
    drawPlayerBoard(0, 400);
}

function initMatrix() {
    for (var i=0; i<4; i++) {
        for (var j=0; j<4; j++) {
            matrix[i][j] = getRandomTile();
        }
    }
}

function drawMatrix() {
    drawGrid(400, 400, 100, 100, 210);

    for (var i=0; i<matrix.length; i++) {
        for (var j=0; j<matrix.length; j++) {
            if (matrix[i][j] == -1) {
                default_tile.resize(100, 100);
                image(default_tile, 100*j+100, 100*i+210);
            } else {
                tiles[matrix[i][j]].img.resize(100, 100);
                image(tiles[matrix[i][j]].img, 100*j+100, 100*i+210);
            }
        }
    }
}

function drawBorder() {
    stroke(175)
    drawGrid(100, 400, 100, 0, 210);
    drawGrid(100, 400, 100, 500, 210);
    drawGrid(400, 100, 100, 100, 110);
    drawGrid(400, 100, 100, 100, 610);
    
    noStroke();

    let coordinates = calculateCoordinates();
    let x = coordinates[0];
    let y = coordinates[1];

    if (!(lastRows == temporaryRows && lastColumns == temporaryColumns)) {
        fill('#FF0000')
        square(temporaryColumns*100+canvasOffsetX, temporaryRows*100+canvasOffsetY, 100);

        if (((!temporaryColumns || temporaryColumns == 5) && (y == temporaryRows)) 
            || ((!temporaryRows || temporaryRows == 5) && (x == temporaryColumns))
            && isInsideMatrix(x, y) && !(lastColumns == -1 && lastRows == -1)) {
            strokeWeight(5);
            stroke('#FF0000')
            noFill();
            square(x*100+canvasOffsetX, y*100+canvasOffsetY, 100);
        }
    }

    if (isOnBorder(x, y, false) && !(x == lastColumns && y == lastRows)) {
        fill('#FFFF00');
        square(x*100+canvasOffsetX, y*100+canvasOffsetY, 100);
        stroke(0);
    } else {
        stroke(0);
        return;
    }
}

function drawPlayerBoard(offsetX, offsetY) {
    let startingX =  windowWidth/2-150+offsetX;
    let startingY = 50+offsetY;

    image(playerboard, startingX, startingY);

    drawGrid(400, 320, 80, startingX, startingY);
}

function drawGrid(width, height, size, startingX, startingY) {
	for (var x = 0; x < width/size; x++) {
		for (var y = 0; y < height/size; y++) {
			strokeWeight(1);
			line(x*size+startingX, y*size+startingY, x*size+startingX, height+startingY);
			line(x*size+startingX, y*size+startingY, width+startingX, y*size+startingY);
		}
	}

    line(startingX, height+startingY, width+startingX, height+startingY);
    line(width+startingX, startingY, width+startingX, height+startingY);
}

function loadTiles() {
    // files = loadStrings('islands/tile_islands.txt');

    for (var i=0; i<files.length; i++) {
        let imageInfo = [];

        imageInfo = files[i].split(/\s/);

        let img = loadImage('islands/' + imageInfo[0]);
        
        let tileCount = Number(imageInfo[7]);

        let island = {
            img: img,
            attribute: {
                tree: Number(imageInfo[1]),
                hut: Number(imageInfo[2]),
                shell: Number(imageInfo[3]),
                ship: Number(imageInfo[4]),
                lei:Number(imageInfo[5]),
                volcano: Number(imageInfo[6]),
                count: tileCount
            }
        }

        tiles.push(island);
        totalNumTiles += tileCount;
    }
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

function calculateCoordinates() {
    canvasOffsetX = 0;
    canvasOffsetY = 110;

    let relativeX = mouseX - canvasOffsetX;
    let relativeY = mouseY - canvasOffsetY;
    
    let xColumns = Math.floor(relativeX/100);
    let yRows = Math.floor(relativeY/100);

    return [xColumns, yRows]
}

function mousePressed() {
    let coordinates = calculateCoordinates();
    xColumns = coordinates[0];
    yRows = coordinates[1];

    if (isInsideMatrix(xColumns, yRows)) {
        if ((!lastColumns || lastColumns == 5) && (yRows == lastRows)) {
            matrix[yRows-1][xColumns-1] = getRandomTile();
        } else if ((!lastRows || lastRows == 5) && (xColumns == lastColumns)) {
            matrix[yRows-1][xColumns-1] = getRandomTile();
        } else {
            return;
        }
    } else if (isOnBorder(xColumns, yRows, false)) {
        moveShip(xColumns, yRows);
    }
}

function moveShip(x, y) {
    if (confirmMove) {
        if (lastColumns == -1 && lastRows == -1) {
            lastColumns = temporaryColumns;
            lastRows = temporaryRows;

        } else {
            let startKey;
            let endKey;

            startColumns = lastColumns;
            startRows = lastRows;

            lastColumns = temporaryColumns;
            lastRows = temporaryRows;
            
            startKey = Number('' + startRows + startColumns);
            endKey = Number('' + lastRows + lastColumns);

            startingIndex = unwrapBorder[startKey];
            endingIndex = unwrapBorder[endKey];
            
            if (endingIndex - startingIndex < 0) {
                boatDistance = endingIndex - startingIndex + 16;
            } else {
                boatDistance = endingIndex - startingIndex;

                if (boatDistance == 0) {
                    boatDistance = 16;
                }
            }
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

        confirmMove = false;
        isOnBorder(lastColumns, lastRows, true);
        return;
    }

    temporaryColumns = x;
    temporaryRows = y;
}

function getRandomTile() {
    let tile = -1;
    let randomIndex = Math.floor(Math.random() * files.length);

    if (totalNumTiles) {
        while (!tiles[randomIndex].attribute.count) {
            randomIndex = Math.floor(Math.random() * files.length);
        }

        tiles[randomIndex].attribute.count--;
        totalNumTiles--;

        tile = randomIndex;
    }

    return tile;
}

function drawShip() {
    if (offsetShip == 1) {
        image(ship[shipAngle], lastColumns*100+canvasOffsetX+50, lastRows*100+canvasOffsetY+25);
    } else if (offsetShip == 2) {
        image(ship[shipAngle], lastColumns*100+canvasOffsetX+25, lastRows*100+canvasOffsetY+50);
    } else {
        image(ship[shipAngle], lastColumns*100+canvasOffsetX+25, lastRows*100+canvasOffsetY+25);
    }
}

function confirm() {
    confirmMove = true;
    moveShip(xColumns, yRows);
}
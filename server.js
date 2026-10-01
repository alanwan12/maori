// npx nodemon server.js
// npx nodemon server.js -u "http://192.168.0.118:40691"

let tables = {};
let timeNow = new Date();

let prefix = "Maori_";

let maxNumPlayers = 5;

console.log("server start");

var argv = require('minimist')(process.argv.slice(2));

let url_allowed = [];

let timer_minutes = 120;
let timer_seconds = 0;
let timerlength = (timer_minutes*60 + timer_seconds) * 1000;

if (argv.u == undefined) {
    url_allowed = ["http://127.0.0.1:8887",
        "http://192.168.0.122:8887",
        "http://192.168.0.118:8080",
        "http://192.168.0.128:8080",
        "http://192.168.0.116:8080",
        "http://127.0.0.1:8080",
        "http://localhost:8080",
        "http://raspberrypi.local:8080",
        "http://noop.asuscomm.com:8080",
        "http://noop.asuscomm.com",
        "http://bb88.ddns.net:8887"
    ];
} else {
    url_allowed.push(argv.u);
}

url_allowed.push("http://bb88.ddns.net");

console.log("CORS: url_allowed = " + url_allowed);

const io = require('socket.io')({
    cors: {
      origin: url_allowed,
      methods: ["GET", "POST"]
    }
});

io.on('connection', (client) => {
    // const userId = await fetchUserId(client);
    // console.log(userId);

    timeNow.setTime(Date.now()); console.log(timeNow.toString());
    console.log("client.id: " + client.id);

    client.emit('init', 0);

    client.emit('id', client.id);

    client.on("createRoom", function(id) {
        let room = prefix + id;

        timeNow.setTime(Date.now()); console.log(timeNow.toString());
        console.log("createRoom: " + room);
        
        tables[id] = {playerNumber: 0, timer: setTimeout(timeout, timerlength, id), playerIDs: [id]};

        client.join(room);
    });

    client.on('join', function(msg) {
        timeNow.setTime(Date.now()); console.log(timeNow.toString());
        console.log(tables);

        let roomNames = Object.keys(tables);
        let isMatched = false;
        let roomId = msg;

        roomNames.forEach(function(element) {
            if (roomId.length == 40) {
                let disconnectedRoomId = roomId.substring(0, 20);
                let disconnectedPlayerId = roomId.substring(20);

                if (disconnectedRoomId === element) {
                    let room = prefix + element;
                    let disconnectedPlayerNumber = tables[disconnectedRoomId].playerIDs.indexOf(disconnectedPlayerId);
                                        
                    isMatched = true;

                    // client.emit('receive', gameState);
                    
                    client.join(room);

                    timeNow.setTime(Date.now()); console.log(timeNow.toString());
                    console.log("Joined room: " + room);
                    // console.log(msg + " " + element);

                    client.to(room).emit("newPlayerJoined", [client.id, disconnectedPlayerNumber, true]);

                    return; 
                }
            } else if (roomId === element) {
                let room = prefix + element;
                let nextPlayerNumber = tables[element].playerNumber + 1;

                isMatched = true;

                if (nextPlayerNumber >= maxNumPlayers) {
                    client.emit('error', 'Failed to join the game: this room has reached the maximum number of players');
                    return;
                }

                // client.emit('receive', gameState);
                
                client.join(room);

                timeNow.setTime(Date.now()); console.log(timeNow.toString());
                console.log("Joined room: " + room);
                // console.log(msg + " " + element);

                client.to(room).emit("newPlayerJoined", [client.id, nextPlayerNumber, false]);

                return; 
            }
        })

        if (!isMatched) {
            client.emit('error', 'Failed to join the game: no room with this ID exists, please double check the ID and delete any unnecessary spaces');
        }
    });

    client.on('joinAttempt', function(msg) {
        let results = msg[msg.length-1];

        if (results == -1) {
            let playerID = msg[0];

            client.to(playerID).emit('error', 'Failed to join the game: another player has already taken your spot');
        } else if (results == -2) {
            let playerID = msg[0];

            client.to(playerID).emit('error', 'Failed to join the game: game is already in progress. YOU ARE NOW SPECTATING. Wait until the game is finished to join.');
            client.to(playerID).emit('spectate', -1);
        } else if (results == 0) {
            let playerID = msg[0];
            let nextPlayerNumber = msg[1];
            let roomId = msg[2]; 

            tables[roomId].playerNumber = nextPlayerNumber;
            tables[roomId].playerIDs.push(playerID);
            client.to(playerID).emit('init', nextPlayerNumber);
        } else {
            let playerID = msg[0];
            let disconnectedPlayerNumber = msg[1];
            let roomId = msg[2]; 

            tables[roomId].playerIDs[disconnectedPlayerNumber] = playerID;
            client.to(playerID).emit('init', disconnectedPlayerNumber);
        }
    });

    client.on('sendGameState', function(msg) {
        let [id, gameState, isNewPlayer] = msg;
        let roomId = prefix + id;

        timeNow.setTime(Date.now()); console.log(timeNow.toString());
        console.log("sendGameState: " + roomId + gameState);

        client.to(roomId).emit("receiveGameState", [gameState, isNewPlayer]);
        // client.emit("receiveGameState", gameState);

        clearTimeout(tables[id].timer);
        tables[id].timer = setTimeout(timeout, timerlength, id);
    });

    client.on("disconnecting", (reason) => {
        let playerID;
        let playerNumber;
        let counter = 0;

        client.rooms.forEach(function (element) {                        
            if (counter == 0) {
                playerID = element;
            } else if (counter == 1) {
                playerNumber = tables[element.substring(prefix.length)].playerIDs.indexOf(playerID);
                client.to(element).emit("leaving", [playerNumber, playerID]);
                console.log("disconnecting from " + element);
            }
            
            counter++
        });

        console.log("disconnect: " + reason);
    });
});

function timeout(id) {
    let roomId = prefix + id;

    io.emit('timeout', "Idle for longer than " + timer_minutes + " minutes. Leaving room and closing connections");
    io.in(roomId).disconnectSockets(true);
    delete tables[id];

    console.log(roomId + " has timed out and been disconnected")
}

io.listen(3000);

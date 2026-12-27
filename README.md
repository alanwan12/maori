# 🌊 Māori Board Game

A web-based implementation of the traditional **Māori Board Game**, combining local "hotseat" multiplayer and real-time online play over a local network. The client is a p5.js canvas page (`maori.html` + `maori.js`) and the online server is a small Node.js + Socket.io program (`server.js`). The author's deployment target was a Raspberry Pi running the Socket.io server as a systemd service (see `maori-game.service`).

---

## 🎮 Features
- **Dashboard UI**: A dark, teal/coral themed page (`style.css`) with a Local Lobby card, an Online Lobby card and a Turn Controls card above the game canvas.
- **Local Play**: Hotseat play for 2 to 5 players (the Players input is limited to 2-5), with a selectable first player.
- **Online Multiplayer**: Create an online room (identified by a Room ID), join by entering a Room ID, set a nickname, and rejoin after a disconnect with a Rejoin Code (shown on the page when a player drops). A client that joins a game already in progress is switched to spectating. The server allows at most 5 players per room, and closes a room after 120 minutes with no game-state updates.
- **Turn guide**: An instruction box (`#guide`) shows what to do next (for example, "Place the ship by clicking the squares around the tile matrix"). Moves are made by clicking on the canvas; the page has **Confirm Move** and rotate counter-clockwise / clockwise buttons, plus a **Reset Online Game** button in the Online Lobby.
- **Rules**: The footer links to `Maori_Game.pdf` (the rules document included in this repo).

---

## 📂 Project Structure

```bash
Maori_BoardGame/
├── island_tiles_1/          # Tile graphics actually loaded by maori.js (all tiles listed in maori.js are present)
├── island_tiles/            # Older prototype (see "Status" below); not used by maori.html
├── style.css                # Page stylesheet
├── maori.html               # Main client page (lobbies, controls, canvas holder)
├── maori.js                 # Complete client-side game state, p5.js canvas render & animations
├── server.js                # Node.js WebSocket game coordinator server using Socket.io
├── Maori_Game.pdf           # Board game rules document
├── default_tile.png         # Neutral/empty board space tile
├── playerboard.png          # Visual base board image for each player's island grid
├── shell.png                # Resource representation for scoring / shell counts
├── ship_neutral.png         # Ship icon (Neutral/0 deg)
├── ship_neutral90.png       # Ship icon rotated (90 deg)
├── ship_neutral-90.png      # Ship icon rotated (-90 deg)
├── tile_backside.jpg        # Draw pile card backside graphic
├── package.json             # Server dependency config and execution scripts (socket.io, minimist; nodemon for dev)
├── package-lock.json        # npm lockfile
├── start_servers.sh         # Linux/macOS launcher (npm install, then node server.js + python http.server 8080)
├── start_servers.bat        # Windows launcher (same steps, in two Command Prompt windows)
├── maori-game.service       # systemd unit file for the Raspberry Pi deployment
└── .gitignore               # Git exclusions (node_modules, OS files, logs, .env files)
```

---

## 🛠️ Technology Stack
1. **Client Interface**:
   - **Structure**: Plain HTML5 (`maori.html`).
   - **Styling**: Vanilla CSS (`style.css`) with Google Fonts `Outfit` and `Space Grotesk` loaded via `@import`.
   - **Visual Rendering**: `p5.js` (loaded from the jsDelivr CDN as `p5@latest`) draws the board, tiles and player boards on a canvas.
   - **Real-Time Communications**: `socket.io-client` 4.2.0 loaded from the cdnjs CDN.
   - Because the libraries and fonts come from CDNs, the page needs an internet connection to load them.

2. **Network Server**:
   - **Platform**: `Node.js` runtime.
   - **Socket Framework**: `Socket.io` (`^4.7.2`) server in `server.js` that keeps rooms in memory, relays join/rejoin messages, and forwards each game state sent by a client to the other clients in the room. Game rules are enforced in the client (`maori.js`), not on the server. `minimist` is used for the `-u` option.

---

## 🚀 How to Run the Game

We have provided super easy automated launchers for Windows and Linux, as well as manual instructions for custom command-line setups.

### 🏁 Easy Launch on Windows (Single-Click)
In the root directory, simply **double-click the `start_servers.bat` script**!
- It automatically verifies if Node.js is installed.
- It automatically runs `npm install` to load all game backend dependencies.
- It boots both the real-time Socket.io Node server (port `3000`) and the Python web server (port `8080`) in two independent, native Command Prompt windows.
- It automatically launches your default web browser and navigates to the live game page!
- *To turn off the game servers when you're done, simply close the two newly opened Command Prompt windows.*

---

### 🐧 Easy Launch on Linux / macOS
Open a terminal in the project's root folder and run:
```bash
# 1. Give executable permissions to the script
chmod +x start_servers.sh

# 2. Run the launcher
./start_servers.sh
```
- It automatically verifies Node.js and Python dependencies and runs `npm install`.
- It boots both the game server (port `3000`) and the web server (port `8080`) in the background using `nohup` (logging to `game_server.log` and `web_server.log` respectively).
- It attempts to automatically open the game in your default browser using `xdg-open` or `open`.
- *To turn off the servers when you're done, the script will output the exact termination command showing the active process IDs (e.g. `kill PID1 PID2`).*

---

### 🛠️ Manual CLI Launch (Cross-Platform)

#### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) (which includes `npm`) installed on your system.

#### 2. Install Server Dependencies
Open a terminal in the project's root folder and run:
```bash
npm install
```

#### 3. Start the Multiplayer Server
By default, the server runs on port `3000`. Start the server by running:
```bash
npm start
```
*For development auto-reloads, you can use:*
```bash
npm run dev
```

#### 4. Run the Web Client
The web client can be opened directly or served over HTTP. 

> [!NOTE]
> For online multiplayer to work across multiple devices on your local network, serve the folder from an HTTP web server on your host machine, and make sure that page's origin is allowed by the server's CORS list (see "Networking Configuration").

##### Option A: Run a Local Python Web Server (Recommended)
In another terminal, from the project root, run:
```bash
python3 -m http.server 8080   # or: python -m http.server 8080
```
Then, open your browser and navigate to:
- `http://localhost:8080/maori.html` (on the host machine)
- `http://<your-host-ip>:8080/maori.html` (on other devices in your local network)

##### Option B: Direct File Execution
You can open `maori.html` directly from disk, but this has not been verified. Online mode is unlikely to work that way: `server.js` only accepts the `http://...` origins in its allow-list (or the one passed with `-u`), and a page opened from `file://` is not one of them. Use Option A for online play.

---

## 📡 Networking Configuration

The game uses two server components (the author's deployment used a Raspberry Pi; `192.168.0.128:8080` and `raspberrypi.local:8080` are among the origins in `server.js`):
1. **Web Server (Port `8080`)**: Any static file server. The launcher scripts use `python -m http.server 8080`.
2. **WebSocket Server (Port `3000`)**: `server.js` (`io.listen(3000)`); the port is hard-coded.

Without arguments, `server.js` allows a fixed list of CORS origins: `http://localhost:8080`, `http://127.0.0.1:8080`, `http://127.0.0.1:8887`, `http://raspberrypi.local:8080`, and several hard-coded LAN IPs / dynamic-DNS hostnames from the author's network. Opening the game from any other address (for example your own LAN IP) will be rejected until you pass `-u`. `-u` takes a single origin and **replaces** that default list (the server always also allows `http://bb88.ddns.net`):
```bash
node server.js -u "http://<your-custom-ip>:<port>"
```

For custom network deployments, you can modify the connection URL in `maori.js` (`createOnlineGame` function):
```javascript
let port_server = 3000;
let url_server = location.hostname + ":" + port_server; // Connects to socket server on the same host
```

---

## ⚙️ Running as a systemd Service on Linux (Raspberry Pi)

`maori-game.service` is the systemd unit file from the author's Raspberry Pi deployment. It starts the multiplayer (Socket.io) server and restarts it on failure. It does not serve the static files on port 8080; that needs a separate web server.

### Service Details (`maori-game.service`)
- **WorkingDirectory**: `/home/pi/work/MultiplayerMaori/server`
- **User**: `pi`
- **ExecStart**: `npx nodemon server.js -c ${WorkingDirectory}` (the `-c` argument is not read by `server.js`; `nodemon` must be available to `npx`, and it is only a dev dependency in `package.json`)
- **Auto-Recovery**: `Restart=on-failure` with `RestartSec=5s`

### How to Install on a New Linux System
1. Copy the `maori-game.service` file to the systemd directory:
   ```bash
   sudo cp maori-game.service /etc/systemd/system/
   ```
2. Open `/etc/systemd/system/maori-game.service` and adjust `WorkingDirectory` and `User` if your directory paths or username differ.
3. Reload systemd to recognize the new configuration:
   ```bash
   sudo systemctl daemon-reload
   ```
4. Enable the service to run automatically on system boot:
   ```bash
   sudo systemctl enable maori-game.service
   ```
5. Start the server service immediately:
   ```bash
   sudo systemctl start maori-game.service
   ```

### Managing the Service
- **Check Live Status**: `sudo systemctl status maori-game.service`
- **Stop Server**: `sudo systemctl stop maori-game.service`
- **Restart Server**: `sudo systemctl restart maori-game.service`
- **View Real-Time Logs**: `journalctl -u maori-game.service -f`

---

## Status / Known Limitations
- **Not verified by running**: this README was checked against the source files; the game itself was not run end to end while writing it, and there are no automated tests.
- **Deployment details are not in the repo**: the Raspberry Pi layout (which web server serves port 8080, where files live on the Pi) cannot be confirmed from this code. Only the systemd unit and the CORS allow-list in `server.js` reflect it.
- **CORS allow-list is hard-coded** (see "Networking Configuration"); playing from a new host or IP requires starting the server with `-u`.
- **Server state is in memory only**: restarting the server drops all rooms. Rooms also close after 120 minutes without a game-state update.
- **`maori-game.service` is a Pi-specific copy**: the paths and `pi` user will need editing, and its `ExecStart` runs `nodemon` rather than `npm start`.
- **`island_tiles/` is an older prototype that does not run on its own**: its `maori.html`/`maori.js` load tile images from an `islands/` folder (and `i*.jpeg` file names) that are not in this repo. The current game uses `island_tiles_1/`.
- `package.json` is set to `"license": "MIT"` but the repo has no LICENSE file.

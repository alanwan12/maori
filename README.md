# 🌊 Māori Board Game

An elegant, high-fidelity, web-based implementation of the traditional **Māori Board Game**, combining local "hotseat" multiplayer and real-time online play over a local network.

This codebase contains a clean, complete, and search-optimized copy of the client-side game interface and the Node.js Socket.io server retrieved directly from the Raspberry Pi server deployment.

---

## 🎮 Features
- **Modern Responsive Dashboard**: A beautiful, dark oceanic user interface inspired by Polynesian art and culture, complete with glassmorphic dashboards, soft teals, coral highlights, and premium hover animations.
- **Robust Local Play**: Hotseat play supporting 2 to 5 players with customizable player orders.
- **Real-Time Network Multiplayer**: Instant online lobby creation with unique Room IDs, dynamic player connection management, automatic spectator transitions for in-progress games, and reconnection support (via Rejoin Codes).
- **Interactive Guides**: A responsive live instruction box that guides players step-by-step through their moves (e.g. ship movement, tile selection, rotation, placing, or discarding).
- **Complete Rules**: Instant access to the official game rules PDF.

---

## 📂 Project Structure

```bash
Maori_BoardGame/
├── island_tiles_1/          # Directory containing all visual tile graphics
├── style.css                # Premium custom dark/teal Maori-inspired CSS stylesheet
├── maori.html               # Main search-optimized visual client index
├── maori.js                 # Complete client-side game state, p5.js canvas render & animations
├── server.js                # Node.js WebSocket game coordinator server using Socket.io
├── Maori_Game.pdf           # Official board game rules and scoring details
├── default_tile.png         # Neutral/empty board space tile
├── playerboard.png          # Visual base board image for each player's island grid
├── shell.png                # Resource representation for scoring / shell counts
├── ship_neutral.png         # Ship icon (Neutral/0 deg)
├── ship_neutral90.png       # Ship icon rotated (90 deg)
├── ship_neutral-90.png      # Ship icon rotated (-90 deg)
├── tile_backside.jpg        # Draw pile card backside graphic
├── package.json             # Server dependency config and execution scripts
└── .gitignore               # Standard git exclusions (node_modules, OS caches)
```

---

## 🛠️ Technology Stack
1. **Client Interface**:
   - **Structure**: Semantic HTML5 & SEO-optimized elements.
   - **Styling**: Modern, premium Vanilla CSS3 featuring custom gradients, Google fonts (`Outfit` & `Space Grotesk`), glassmorphism, responsive grids, and subtle micro-animations.
   - **Visual Rendering**: `p5.js` canvas framework for interactive grid renderings, custom animations (ship floating, active cursor glowing, tile placements), and scoreboard calculations.
   - **Real-Time Communications**: `socket.io-client` for network coordination.

2. **Network Server**:
   - **Platform**: `Node.js` runtime.
   - **Socket Framework**: `Socket.io` server handling room bindings, P2P handshake negotiations, and broadcasting game state models.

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
> For online multiplayer to work across multiple devices on your local network, serve the folder from an HTTP web server on your host machine.

##### Option A: Run a Local Python Web Server (Recommended)
In another terminal, run:
```bash
python -m http.server 8080
```
Then, open your browser and navigate to:
- `http://localhost:8080/maori.html` (on the host machine)
- `http://<your-host-ip>:8080/maori.html` (on other devices in your local network)

##### Option B: Direct File Execution
You can also simply double-click the `maori.html` file to play it directly in your browser. (Note: Online mode requires the server to be running on your local machine and CORS settings in `server.js` configured accordingly).

---

## 📡 Networking Configuration

The game uses two server components (originally hosted on a Raspberry Pi at `192.168.0.128`):
1. **Web Server (Port `8080`)**: Serves the static HTML/JS client assets and handles files.
2. **WebSocket Server (Port `3000`)**: Facilitates the low-latency game room state sync.

In `server.js`, CORS configurations list specific approved origins. If you change your server's host IP address, you can configure allowed origins by passing the `-u` command-line argument when starting the server:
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

We have successfully archived the original `maori-game.service` systemd unit file from the Raspberry Pi. This service manages the automatic startup, process monitoring, and recovery of your multiplayer server.

### Service Details (`maori-game.service`)
- **WorkingDirectory**: `/home/pi/work/MultiplayerMaori/server`
- **User**: `pi` (runs securely as standard system user)
- **Execution Script**: `npx nodemon server.js`
- **Auto-Recovery**: Enabled (restarts on process failure after 5s)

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

## 🏛️ Original Raspberry Pi Setup Details
During our inspection of your Raspberry Pi (`192.168.0.128`), we found the following service structure:
- **Nginx/Apache Web Server** running on port `8080` with a standard directory listing home page, serving static game files from `/var/www/html/uploads/`.
- **PHP integration** (`upload.php` action) handling file transfers.
- **Node.js Socket.io Server** running on port `3000`, initiated via a systemd background service (`maori-game.service`), managing network-based multiplayer rooms.


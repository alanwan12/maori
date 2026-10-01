#!/bin/bash

echo "================================================================="
echo "             MAORI BOARD GAME LAUNCHER & INSTALLER (LINUX)       "
echo "================================================================="
echo

# 1. Verify Node.js is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js was not found on this system."
    echo "Please install Node.js (e.g. 'sudo apt install nodejs npm') to run the game server."
    echo
    exit 1
fi
echo "[OK] Node.js is installed."

# 2. Verify Python is installed
if command -v python3 &> /dev/null; then
    PYTHON_CMD="python3"
elif command -v python &> /dev/null; then
    PYTHON_CMD="python"
else
    echo "[ERROR] Python was not found on this system."
    echo "Please install Python to serve the game assets."
    echo
    exit 1
fi
echo "[OK] Python is installed."

# 3. Install dependencies
echo "[INFO] Installing server dependencies (Socket.io, Minimist)..."
npm install
if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install npm dependencies."
    echo
    exit 1
fi
echo "[OK] Dependencies are up to date."
echo

# 4. Launch the low-latency Socket.io game server on port 3000 in background
echo "[INFO] Starting Maori Game Server (Port 3000)..."
nohup node server.js > game_server.log 2>&1 &
GAME_PID=$!

# 5. Launch the Python HTTP web server on port 8080 in background
echo "[INFO] Starting Maori Web Server (Port 8080)..."
nohup $PYTHON_CMD -m http.server 8080 > web_server.log 2>&1 &
WEB_PID=$!

echo "[OK] Servers started successfully in the background!"
echo "     - Game Server PID: $GAME_PID (Logging to game_server.log)"
echo "     - Web Server PID:  $WEB_PID (Logging to web_server.log)"
echo

# 6. Launch the game in default browser (if desktop environment exists)
if command -v xdg-open &> /dev/null; then
    echo "[INFO] Launching the game in your default browser..."
    xdg-open http://localhost:8080/maori.html &> /dev/null &
elif command -v open &> /dev/null; then
    echo "[INFO] Launching the game in your default browser..."
    open http://localhost:8080/maori.html &> /dev/null &
else
    echo "[INFO] Headless environment detected. Please open http://localhost:8080/maori.html on your client machine."
fi

echo
echo "================================================================="
echo "Launcher execution completed!"
echo
echo "To shut down the servers, run:"
echo "  kill $GAME_PID $WEB_PID"
echo "================================================================="
echo

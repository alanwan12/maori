@echo off
title Maori Board Game Launcher
echo =================================================================
echo             MAORI BOARD GAME LAUNCHER & INSTALLER
echo =================================================================
echo.

:: 1. Verify Node.js is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js was not found on this system.
    echo Please download and install Node.js from https://nodejs.org/
    echo to run the low-latency multiplayer game server.
    echo.
    pause
    exit /b
)

echo [OK] Node.js is installed.

:: 2. Install dependencies if not already done
echo [INFO] Installing server dependencies (Socket.io, Minimist)...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install npm dependencies.
    echo Please verify your internet connection and try again.
    echo.
    pause
    exit /b
)

echo [OK] Dependencies are up to date.
echo.

:: 3. Launch the low-latency Socket.io game server on port 3000
echo [INFO] Launching Maori Game Server (Port 3000) in a new window...
start "Maori Game Server" cmd /k "title Maori Game Server && node server.js"

:: 4. Launch the Python HTTP web server on port 8080
echo [INFO] Launching Maori Web Server (Port 8080) in a new window...
start "Maori Web Server" cmd /k "title Maori Web Server && python -m http.server 8080"

echo [OK] Servers started successfully!
echo.

:: 5. Launch the game in the default browser
echo [INFO] Launching the game in your default browser...
start http://localhost:8080/maori.html

echo.
echo =================================================================
echo Launcher execution completed!
echo.
echo - The game page has been opened in your web browser.
echo - To shut down the game servers when you are finished,
echo   simply close the two newly opened Command Prompt windows.
echo =================================================================
echo.
pause

@echo off
REM LearnRoute Backend Setup Script for Windows

echo ======================================
echo LearnRoute Backend Setup
echo ======================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [X] Node.js is not installed. Please install it from https://nodejs.org/
    pause
    exit /b 1
)

REM Get Node.js and npm versions
echo.
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo [✓] Node.js version: %NODE_VERSION%
echo [✓] npm version: %NPM_VERSION%
echo.

REM Navigate to backend folder
cd backend

REM Check if package.json exists
if not exist "package.json" (
    echo [X] package.json not found in backend folder
    pause
    exit /b 1
)

REM Install dependencies
echo [*] Installing dependencies...
call npm install

if %ERRORLEVEL% EQU 0 (
    echo [✓] Dependencies installed successfully!
    echo.
    echo ======================================
    echo Setup Complete!
    echo ======================================
    echo.
    echo To start the server, run:
    echo   npm start
    echo.
    echo To start with auto-reload (development):
    echo   npm run dev
    echo.
    echo Server will run on: http://localhost:5000
    echo.
    pause
) else (
    echo [X] Failed to install dependencies
    pause
    exit /b 1
)

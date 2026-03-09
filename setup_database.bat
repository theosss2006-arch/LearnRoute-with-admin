@echo off
REM LearnRoute Database Setup Script for Windows

echo.
echo ========================================
echo LearnRoute Database Setup - Windows
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install Node.js first.
    echo Visit: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo + Node.js found: %NODE_VERSION%

REM Check if MongoDB is installed
echo.
echo Checking MongoDB status...

where mongosh >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    echo + MongoDB Shell found
    REM Try to connect to MongoDB
    mongosh --eval "db.version()" >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        echo + MongoDB is running
    ) else (
        echo ! MongoDB Shell found but not connected.
        echo   Please ensure MongoDB service is running.
        echo   Check Services: services.msc ^> MongoDB Server ^> Start
    )
) else (
    echo ! MongoDB Shell not found.
    echo   Install from: https://www.mongodb.com/try/download/community
    echo   Or: Download and run MongoDB Community Edition installer
)

echo.
echo Installing dependencies...
call npm install

echo.
echo Checking .env file...
if not exist ".env" (
    echo Creating .env from .env.example...
    copy .env.example .env
    echo + .env created. Please update if needed.
)

echo.
echo Seeding database with test data...
call npm run seed

echo.
echo ========================================
echo + Database setup completed successfully!
echo.
echo Test Credentials:
echo   Email: john@example.com
echo   Password: Test@123456
echo.
echo Start the server with:
echo   npm run dev
echo.
pause

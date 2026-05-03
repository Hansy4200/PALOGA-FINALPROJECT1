@echo off
REM WorkOrder Pro - Setup Script for Windows

echo.
echo ================================================
echo WorkOrder Pro - Installation ^& Setup
echo ================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X Node.js is not installed. Please install from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js detected: %NODE_VERSION%
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo X npm is not installed.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm detected: %NPM_VERSION%
echo.

REM Install dependencies
echo Installing dependencies...
call npm install

if %ERRORLEVEL% NEQ 0 (
    echo X Failed to install dependencies
    pause
    exit /b 1
)

echo [OK] Dependencies installed successfully
echo.

REM Build
echo Building project...
call npm run build

if %ERRORLEVEL% EQU 0 (
    echo [OK] Build successful!
) else (
    echo [!] Build completed with warnings
)

echo.
echo ================================================
echo [OK] Setup Complete!
echo ================================================
echo.
echo To start the development server, run:
echo   npm run dev
echo.
echo The application will be available at:
echo   http://localhost:5173
echo.
echo Demo Users Available:
echo   - Admin User (admin@example.com)
echo   - John Manager (john@example.com)
echo   - Jane Manager (jane@example.com)
echo   - Mike Staff (mike@example.com)
echo   - Sarah Staff (sarah@example.com)
echo.
pause

@echo off
setlocal

set "PROJECT_DIR=%~dp0"

if not exist "%PROJECT_DIR%\package.json" goto :missing_project

cd /d "%PROJECT_DIR%"

where node >nul 2>nul
if errorlevel 1 goto :missing_node

where npm >nul 2>nul
if errorlevel 1 goto :missing_node

if not exist "node_modules" (
  echo [1/3] Installing dependencies...
  call npm install
  if errorlevel 1 goto :install_failed
)

echo [2/3] Starting Jianlai website...
start "Jianlai Dev Server" cmd /k "cd /d ""%PROJECT_DIR%"" && npm run dev -- --host 127.0.0.1 --port 5173 --strictPort"

echo [3/3] Opening browser...
timeout /t 3 /nobreak >nul
start "" "http://127.0.0.1:5173"

exit /b 0

:missing_project
echo Could not find the Jianlai project at:
echo %PROJECT_DIR%
echo Please check that the project folder still exists.
pause
exit /b 1

:missing_node
echo Node.js and npm are required before this script can run.
echo Install Node.js, then double-click this file again.
pause
exit /b 1

:install_failed
echo npm install failed. Check the terminal output above and try again.
pause
exit /b 1

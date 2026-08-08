@echo off
title AYORA Ocean Retreats - Clean Setup
echo.
echo Cleaning previous dependencies...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json
echo.
echo Installing AYORA packages...
call npm install
if errorlevel 1 (
  echo.
  echo Installation failed. Check your internet connection and try again.
  pause
  exit /b 1
)
echo.
echo Starting AYORA...
call npm run dev
pause

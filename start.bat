@echo off
title Vegan Direction India - demo
cd /d "%~dp0"
echo Starting the Vegan Direction India demo...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
if errorlevel 1 (
  echo.
  echo The server could not start. Opening the site directly from the folder instead.
  start "" "%~dp0site\index.html"
)
pause

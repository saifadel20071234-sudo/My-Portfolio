@echo off
cd /d "%~dp0"
title Saif Adel Portfolio Server
echo Starting Saif Adel Portfolio...
start "" cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"
call npm.cmd run dev
pause

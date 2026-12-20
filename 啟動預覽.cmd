@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo 請先安裝 Node.js 22 以上，再重新執行。
  pause
  exit /b 1
)
echo 旅する日本語：請開啟 http://localhost:4173
echo 保持此視窗開啟。關閉視窗即可停止預覽。
node server.mjs
pause

@echo off
cd /d "%~dp0"
echo ============================================
echo   BeautyNest - starting backend + frontend
echo ============================================
echo.
echo   Once you see "BeautyNest backend running",
echo   open:  http://localhost:3000
echo.
echo   Keep this window OPEN while using the site.
echo   Press Ctrl+C to stop.
echo.
node server.js
pause

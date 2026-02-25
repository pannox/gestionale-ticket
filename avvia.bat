@echo off
cd /d "%~dp0"

echo Avvio Ticketing Assistenza...
echo.
echo Aprendo http://localhost:3000 quando il server e' pronto.
echo Per fermare: chiudi questa finestra o premi Ctrl+C.
echo.

npm run dev

pause

@echo off
setlocal
title Push to GitHub
cd /d "%~dp0"

echo.
echo === Gestionale Ticket - Upload su GitHub ===
echo https://github.com/pannox/gestionale-ticket
echo.

if not exist ".git" goto init_git
echo [1/5] Git gia inizializzato.
goto step2
:init_git
echo [1/5] Inizializzo Git...
git init
git branch -M main
echo Fatto.
:step2

echo.
echo [2/5] Aggiungo i file...
git add .
git status

echo.
echo [3/5] Creo il commit...
git commit -m "Update - gestionale ticket"
if errorlevel 1 goto no_commit
echo Commit creato.
goto step4
:no_commit
echo Nessuna modifica da registrare.
:step4

echo.
echo [4/5] Collego GitHub...
git remote add origin https://github.com/pannox/gestionale-ticket.git 2>nul
if errorlevel 1 goto set_remote
echo Remote aggiunto.
goto step5
:set_remote
git remote set-url origin https://github.com/pannox/gestionale-ticket.git
echo Remote aggiornato.
:step5

echo.
echo [5/5] Invio su GitHub...
git push -u origin main
if errorlevel 1 goto push_fail

echo.
echo === Completato ===
echo https://github.com/pannox/gestionale-ticket
echo.
pause
exit /b 0

:push_fail
echo.
echo Se e la prima volta, accedi a GitHub quando richiesto.
echo.
pause
exit /b 1

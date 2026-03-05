@echo off
TITLE Lancement Application Gestion d'Acquisto
echo ==========================================
echo Nettoyage des processus fantomes...
echo ==========================================

:: Tuer les processus sur les ports 5400 et 5401
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5400') do taskkill /f /pid %%a 2>nul
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5401') do taskkill /f /pid %%a 2>nul

echo ==========================================
echo Lancement du Backend et du Frontend...
echo ==========================================

:: Aller dans le dossier de l'application
cd /d "C:\Users\AymZah\Desktop\Gestion d'aquisto\acquisto_webapp"

:: Lancer le backend en arriere-plan
start /b cmd /c "cd backend && node server.js"

:: Attendre un peu que le backend demarre
timeout /t 2 /nobreak > nul

:: Lancer le frontend
start /b cmd /c "cd frontend && npm run dev"

echo.
echo Application en cours de lancement...
echo.
echo Votre lien : http://localhost:5400
echo Lien reseau : http://192.168.50.230:5400
echo.
echo Ouverture automatique du navigateur dans 5 secondes...
timeout /t 5 /nobreak > nul
start http://localhost:5400
echo.
echo ==========================================
echo NE FERMEZ PAS CETTE FENETRE pendant l'utilisation.
echo ==========================================
pause

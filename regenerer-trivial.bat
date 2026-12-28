@echo off
chcp 65001 >nul
cd /d "%~dp0"
call npm install --no-audit --no-fund || goto erreur
call npm run trivial || goto erreur
echo.
echo Questions regenerees. Il reste a faire le commit et le push.
pause
exit /b 0
:erreur
echo.
echo ECHEC : lis le message ci-dessus. Aucune question na ete modifiee.
pause
exit /b 1

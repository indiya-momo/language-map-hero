@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   일본어 단어장 앱 실행 (language-map-hero)
echo   잠시 후 브라우저에서 http://localhost:3000 이 열립니다.
echo   끄려면 이 창에서 Ctrl+C 를 누른 뒤 Y 를 입력하세요.
echo ============================================
echo.
call npm start
pause

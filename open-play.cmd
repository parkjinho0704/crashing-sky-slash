@echo off
setlocal
cd /d "%~dp0"

if not exist "play.html" (
  echo play.html 파일을 찾을 수 없습니다.
  pause
  exit /b 1
)

start "" "%~dp0play.html"
endlocal

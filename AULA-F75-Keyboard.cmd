@echo off
if not exist "%~dp0index.html" (
  echo index.html bulunamadi. Zip dosyasini klasore cikartip tekrar dene.
  pause
  exit /b 1
)
start "" msedge --app="file:///%~dp0index.html"

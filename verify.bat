:; set -e; npm test; npm run build; exit 0
@echo off
setlocal
cd /d "%~dp0"
if not exist node_modules\.bin\vite.cmd (
  call npm ci || exit /b 1
)
call npm test || exit /b 1
call npm run build || exit /b 1
echo Ready: docs\index.html

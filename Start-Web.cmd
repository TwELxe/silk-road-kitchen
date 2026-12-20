@echo off
cd /d "%~dp0"
if not exist node_modules\expo (
  call npm ci --legacy-peer-deps --registry=https://registry.npmjs.com --replace-registry-host=always
  if errorlevel 1 exit /b 1
)
set EXPO_OFFLINE=1
call npm run web
pause

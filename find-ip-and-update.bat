@echo off
echo ========================================
echo AgriLink IP Address Finder and Updater
echo ========================================
echo.

echo Step 1: Finding your computer's IP address...
echo.

for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    set "IP=%%a"
    goto :found
)

:found
REM Trim leading spaces
set "IP=%IP: =%"

echo Your IP address is: %IP%
echo.
echo Step 2: Updating agrilink-mobile/app.json...
echo.

REM Read the current app.json and replace the IP
powershell -Command "$json = Get-Content 'agrilink-mobile/app.json' -Raw; $json = $json -replace 'http://[\d.]+:8080/api', 'http://%IP%:8080/api'; Set-Content 'agrilink-mobile/app.json' -Value $json -NoNewline"

echo.
echo ✓ Updated app.json with new API URL: http://%IP%:8080/api
echo.
echo Step 3: Next steps:
echo 1. Restart Expo: cd agrilink-mobile ^&^& expo start -c
echo 2. Test the connection using ConnectionTestScreen in the app
echo.
echo If this didn't work, manually:
echo - Run 'ipconfig' in Command Prompt
echo - Find your IPv4 Address (usually 192.168.x.x or 10.0.x.x)
echo - Edit agrilink-mobile/app.json and update the apiUrl field
echo.
pause
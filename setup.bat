@echo off
echo Setting up Cover Letter Generator Extension...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Navigate to proxy directory and install dependencies
cd proxy
if not exist package.json (
    echo ERROR: package.json not found in proxy directory
    pause
    exit /b 1
)

echo Installing proxy dependencies...
npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

REM Create .env file template
echo Creating .env file...
if not exist .env (
    echo OPENAI_API_KEY=your-openai-api-key-here > .env
    echo.
    echo ⚠️  IMPORTANT: You need to add your OpenAI API key!
    echo 1. Get your API key from https://platform.openai.com/api-keys
    echo 2. Edit proxy\.env and replace 'your-openai-api-key-here' with your actual key
    echo 3. Then run start-proxy.bat
    echo.
    echo Setup paused - please add your API key first
    pause
    exit /b 1
) else (
    echo .env file already exists
)

echo.
echo ✅ Setup complete!
echo.
echo Next steps:
echo 1. Run 'start-proxy.bat' to start the server
echo 2. Load the Chrome extension from the 'extension' folder
echo 3. Click the extension icon to open the Cover Letter Generator
echo.
pause

#!/bin/bash

echo "🚀 Setting up Cover Letter Generator Extension..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ ERROR: Node.js is not installed."
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Navigate to proxy directory
cd proxy

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "❌ ERROR: package.json not found in proxy directory"
    exit 1
fi

# Install proxy dependencies
echo "📦 Installing proxy dependencies..."
if ! npm install; then
    echo "❌ ERROR: Failed to install dependencies"
    exit 1
fi

# Create .env file for proxy
echo "🔑 Creating .env file for proxy..."
if [ ! -f ".env" ]; then
    echo "OPENAI_API_KEY=your-openai-api-key-here" > .env
    echo ""
    echo "⚠️  IMPORTANT: You need to add your OpenAI API key!"
    echo "1. Get your API key from https://platform.openai.com/api-keys"
    echo "2. Edit proxy/.env and replace 'your-openai-api-key-here' with your actual key"
    echo "3. Then run ./start-proxy.sh"
    echo ""
    echo "❌ Setup paused - please add your API key first"
    exit 1
else
    echo "✅ .env file already exists"
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Run './start-proxy.sh' to start the server"
echo "2. Load the Chrome extension from the 'extension' folder"
echo "3. Click the extension icon to open the Cover Letter Generator"
echo ""
echo "The proxy will run on http://localhost:8787"

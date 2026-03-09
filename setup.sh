#!/bin/bash

# LearnRoute Backend Setup Script

echo "======================================"
echo "LearnRoute Backend Setup"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it from https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js version: $(node --version)"
echo "✓ npm version: $(npm --version)"
echo ""

# Navigate to backend folder
cd backend

# Check if package.json exists
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found in backend folder"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully!"
    echo ""
    echo "======================================"
    echo "Setup Complete!"
    echo "======================================"
    echo ""
    echo "To start the server, run:"
    echo "  npm start"
    echo ""
    echo "To start with auto-reload (development):"
    echo "  npm run dev"
    echo ""
    echo "Server will run on: http://localhost:5000"
    echo ""
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

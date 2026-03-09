#!/bin/bash

# LearnRoute Database Setup Script for Linux/Mac

echo "🚀 LearnRoute Database Setup - Linux/Mac"
echo "=========================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check if MongoDB is running
echo ""
echo "Checking MongoDB status..."
if mongosh --version &> /dev/null; then
    echo "✅ MongoDB Shell found"
    
    # Try to connect to MongoDB
    if timeout 2 mongosh --eval "db.version()" &> /dev/null; then
        echo "✅ MongoDB is running"
    else
        echo "⚠️  MongoDB might not be running. Starting..."
        if brew list mongodb-community &> /dev/null 2>&1; then
            brew services start mongodb-community
            sleep 2
            echo "✅ MongoDB started"
        elif systemctl is-active --quiet mongodb; then
            echo "✅ MongoDB is running"
        else
            echo "❌ Could not start MongoDB. Please start it manually:"
            echo "   Mac: brew services start mongodb-community"
            echo "   Linux: sudo systemctl start mongodb"
            exit 1
        fi
    fi
else
    echo "⚠️  MongoDB Shell (mongosh) not found."
    echo "Install with:"
    echo "  Mac: brew install mongosh"
    echo "  Linux: sudo apt-get install mongosh"
fi

echo ""
echo "Installing dependencies..."
npm install

echo ""
echo "Checking .env file..."
if [ ! -f ".env" ]; then
    echo "Creating .env from .env.example..."
    cp .env.example .env
    echo "✅ .env created. Please update with your MongoDB URI if needed."
fi

echo ""
echo "Seeding database with test data..."
npm run seed

echo ""
echo "=========================================="
echo "✅ Database setup completed successfully!"
echo ""
echo "Test Credentials:"
echo "  Email: john@example.com"
echo "  Password: Test@123456"
echo ""
echo "Start the server with:"
echo "  npm run dev"
echo ""

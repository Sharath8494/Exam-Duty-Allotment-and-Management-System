#!/bin/bash

# EDS Mobile App Startup Script
echo "🚀 Starting EDS Mobile App..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Ionic CLI is installed
if ! command -v ionic &> /dev/null; then
    echo "📦 Installing Ionic CLI..."
    npm install -g @ionic/cli
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Start the development server
echo "🌐 Starting development server..."
echo "📱 Your mobile app will be available at: http://localhost:8100"
echo "💡 Use browser dev tools to simulate mobile devices"
echo "🔧 Make sure your backend server is running on http://localhost:3000"
echo ""

ionic serve

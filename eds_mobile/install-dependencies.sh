#!/bin/bash

echo "📦 Installing EDS Mobile App Dependencies..."

# Install npm dependencies with legacy peer deps to avoid conflicts
echo "Installing npm packages..."
npm install --legacy-peer-deps

echo "✅ Dependencies installed successfully!"
echo ""
echo "🧪 Testing backend connection..."
node test-login.js
echo ""
echo "🚀 You can now run the app with:"
echo "   ionic serve"
echo ""
echo "🔧 For debugging login issues, check:"
echo "   1. Backend server is running on http://localhost:3000"
echo "   2. Browser console for detailed error messages"
echo "   3. Debug info component on login page"
echo "   4. Use 'node test-login.js' to test backend connectivity"

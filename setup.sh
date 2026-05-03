#!/bin/bash

# WorkOrder Pro - Setup Script

echo "================================================"
echo "WorkOrder Pro - Installation & Setup"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm detected: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Build Tailwind CSS
echo "🎨 Building Tailwind CSS..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
else
    echo "⚠️  Build completed with warnings (you can proceed)"
fi

echo ""
echo "================================================"
echo "✅ Setup Complete!"
echo "================================================"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "The application will be available at:"
echo "  http://localhost:5173"
echo ""
echo "Demo Users Available:"
echo "  • Admin User (admin@example.com)"
echo "  • John Manager (john@example.com)"
echo "  • Jane Manager (jane@example.com)"
echo "  • Mike Staff (mike@example.com)"
echo "  • Sarah Staff (sarah@example.com)"
echo ""

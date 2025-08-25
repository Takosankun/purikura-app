#!/bin/bash

# PhotoBooth Pro Setup Script
echo "🎉 Welcome to PhotoBooth Pro Setup!"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create necessary directories
echo "📁 Creating directories..."
mkdir -p captures
mkdir -p printing/hotfolder
mkdir -p public/uploads

echo "✅ Directories created"

# Set up environment file
if [ ! -f .env.local ]; then
    echo "🔧 Creating environment file..."
    cat > .env.local << EOF
# PhotoBooth Pro Environment Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_COUNTDOWN=3
NEXT_PUBLIC_DEFAULT_QUALITY=0.9
PRINT_HOTFOLDER_PATH=./printing/hotfolder
EOF
    echo "✅ Environment file created"
fi

echo ""
echo "🎊 Setup complete! You can now start the application:"
echo ""
echo "   npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo ""
echo "�� Happy capturing!"



#!/bin/bash

echo "🏥 Setting up MediCure Medical Diagnosis Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

echo "✅ Node.js and Python 3 are installed"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend && npm install && cd ..

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend && npm install && cd ..

# Install Python ML dependencies
echo "📦 Installing Python ML dependencies..."
cd backend/ml && pip install -r requirements.txt && cd ../..

# Train the ML model
echo "🤖 Training ML model..."
cd backend/ml && python train_model.py && cd ../..

echo "🎉 Setup complete!"
echo ""
echo "To start the application:"
echo "  npm run dev"
echo ""
echo "This will start:"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5000"
echo ""
echo "⚠️  Remember: This application is for educational purposes only!"
echo "   Always consult with healthcare professionals for medical advice."

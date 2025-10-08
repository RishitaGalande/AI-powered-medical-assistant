@echo off
echo 🏥 Setting up MediCure Medical Diagnosis Application...

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed. Please install Python first.
    pause
    exit /b 1
)

echo ✅ Node.js and Python are installed

REM Install root dependencies
echo 📦 Installing root dependencies...
npm install

REM Install frontend dependencies
echo 📦 Installing frontend dependencies...
cd frontend
npm install
cd ..

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
npm install
cd ..

REM Install Python ML dependencies
echo 📦 Installing Python ML dependencies...
cd backend\ml
pip install -r requirements.txt
cd ..\..

REM Train the ML model
echo 🤖 Training ML model...
cd backend\ml
python train_model.py
cd ..\..

echo 🎉 Setup complete!
echo.
echo To start the application:
echo   npm run dev
echo.
echo This will start:
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo.
echo ⚠️  Remember: This application is for educational purposes only!
echo    Always consult with healthcare professionals for medical advice.
pause

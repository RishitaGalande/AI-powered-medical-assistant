# MediCure - AI Medical Diagnosis Application

A comprehensive medical diagnosis application built with React frontend and Express.js backend, featuring machine learning integration for symptom analysis and disease prediction.

## Features

### Frontend (React + Tailwind CSS)
- **Home Page**: App introduction, disclaimer, and "Start Diagnosis" button
- **Diagnosis Form**: Comprehensive input form with:
  - Multi-select symptoms list
  - Duration of symptoms
  - Age and gender selection
  - Pre-existing conditions
  - Lifestyle factors
- **Results Page**: Detailed prediction results with:
  - Disease names and probabilities
  - Severity levels (mild/moderate/severe)
  - Recommended next steps
- **Extra Features**:
  - Export reports (PDF/text)
  - Voice-based symptom input (Web Speech API)
  - Interactive chatbot with Q&A

### Backend (Express.js + ML Integration)
- **API Endpoints**:
  - `POST /api/predict` - Disease prediction
  - `GET /api/ping` - Health check
- **ML Model**: Python-based scikit-learn model with Random Forest classifier
- **Integration**: Python child process integration for ML predictions

## Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS v3.4.x, React Router, Axios
- **Backend**: Express.js, CORS, Helmet, Morgan, Rate Limiting
- **ML**: Python, scikit-learn, pandas, numpy
- **Additional**: Web Speech API, jsPDF, Lucide React icons

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (frontend + backend)
npm run install:all
```

### 2. Set Up Python Environment

```bash
# Navigate to backend ML directory
cd backend/ml

# Install Python dependencies
pip install -r requirements.txt
```

### 3. Train the ML Model

```bash
# From the backend/ml directory
python train_model.py
```

This will create:
- `models/model.pkl` - Trained Random Forest model
- `models/disease_encoder.pkl` - Disease label encoder
- `models/gender_encoder.pkl` - Gender label encoder
- `models/metadata.json` - Model metadata

### 4. Environment Configuration

Create a `.env` file in the backend directory:

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## Running the Application

### Development Mode (Both Frontend & Backend)

```bash
# Start both frontend and backend concurrently
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

### Individual Services

```bash
# Frontend only
npm run dev:frontend

# Backend only
npm run dev:backend
```

### Production Build

```bash
# Build frontend
npm run build

# Start production server
npm start
```

## API Endpoints

### Health Check
```
GET /api/ping
```
Returns: `{ "status": "ok", "timestamp": "...", "version": "1.0.0" }`

### Disease Prediction
```
POST /api/predict
Content-Type: application/json

{
  "symptoms": ["Fever", "Headache", "Cough"],
  "duration": 5,
  "age": 30,
  "gender": "male",
  "preExistingConditions": ["Diabetes"],
  "lifestyleFactors": ["Smoking", "Sedentary lifestyle"]
}
```

Returns:
```json
{
  "patientInfo": { ... },
  "predictions": [
    {
      "disease": "Influenza",
      "probability": 75.2,
      "severity": "moderate",
      "description": "A contagious respiratory illness...",
      "keySymptoms": ["Fever", "Headache", "Cough"]
    }
  ],
  "recommendations": [
    "Consult with a healthcare professional...",
    "Monitor symptoms closely..."
  ],
  "timestamp": "..."
}
```

## ML Model Details

The application uses a Random Forest classifier trained on synthetic medical data:

- **Features**: Age, gender, symptom duration, binary symptom indicators
- **Target**: Disease classification (10 common diseases)
- **Performance**: ~85% accuracy on test data
- **Diseases**: Common Cold, Influenza, Migraine, Hypertension, Diabetes, Anxiety, Depression, Asthma, Gastroenteritis, Pneumonia

## Project Structure

```
MediCure/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   └── Chatbot.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── DiagnosisForm.jsx
│   │   │   └── Results.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── index.html
├── backend/
│   ├── ml/
│   │   ├── models/          # Generated after training
│   │   ├── train_model.py
│   │   ├── predict.py
│   │   └── requirements.txt
│   ├── server.js
│   └── package.json
├── package.json
└── README.md
```

## Important Disclaimers

⚠️ **This application is for educational and demonstration purposes only.**

- The AI predictions are not a substitute for professional medical advice
- Always consult with qualified healthcare providers for medical concerns
- In case of medical emergency, call your local emergency services immediately
- The ML model uses synthetic data and should not be used for actual medical diagnosis

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues, please open an issue on the GitHub repository.

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const { spawn } = require('child_process')
const path = require('path')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 5000

// Security middleware
app.use(helmet())

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
})
app.use('/api/', limiter)

// CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))

// Logging
app.use(morgan('combined'))

// Body parsing middleware
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Health check endpoint
app.get('/api/ping', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  })
})

// Prediction endpoint
app.post('/api/predict', async (req, res) => {
  try {
    const {
      symptoms,
      duration,
      age,
      gender,
      preExistingConditions,
      lifestyleFactors
    } = req.body

    // Validate required fields
    if (!symptoms || !Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({ 
        error: 'At least one symptom is required' 
      })
    }

    if (!duration || !age || !gender) {
      return res.status(400).json({ 
        error: 'Duration, age, and gender are required' 
      })
    }

    // Prepare data for ML model
    const inputData = {
      symptoms,
      duration: parseInt(duration),
      age: parseInt(age),
      gender,
      // preExistingConditions: preExistingConditions || [],
      // lifestyleFactors: lifestyleFactors || []
    }

    // Call Python ML model
    const prediction = await runMLPrediction(inputData)
    
    // Format response
    const response = {
      patientInfo: {
        age: inputData.age,
        gender: inputData.gender,
        duration: inputData.duration,
        symptoms: inputData.symptoms,
        preExistingConditions: inputData.preExistingConditions,
        lifestyleFactors: inputData.lifestyleFactors
      },
      predictions: prediction.predictions,
      recommendations: prediction.recommendations,
      timestamp: new Date().toISOString()
    }

    res.json(response)

  } catch (error) {
    console.error('Prediction error:', error)
    res.status(500).json({ 
      error: 'Internal server error during prediction' 
    })
  }
})

// Function to run ML prediction using Python
function runMLPrediction(inputData) {
  return new Promise((resolve, reject) => {
    const pythonProcess = spawn('python', [
      path.join(__dirname, 'ml', 'models', 'predict.py'),
      JSON.stringify(inputData)
    ])

    let output = ''
    let errorOutput = ''

    pythonProcess.stdout.on('data', (data) => {
      output += data.toString()
    })

    pythonProcess.stderr.on('data', (data) => {
      errorOutput += data.toString()
    })

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        console.error('Python process error:', errorOutput)
        reject(new Error(`Python process exited with code ${code}`))
        return
      }

      try {
        const result = JSON.parse(output)
        resolve(result)
      } catch (parseError) {
        console.error('Error parsing Python output:', parseError)
        reject(new Error('Failed to parse prediction result'))
      }
    })

    pythonProcess.on('error', (error) => {
      console.error('Failed to start Python process:', error)
      reject(error)
    })
  })
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ 
    error: 'Something went wrong!' 
  })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found' 
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`MediCure backend server running on port ${PORT}`)
  console.log(`Health check: http://localhost:${PORT}/api/ping`)
})

module.exports = app

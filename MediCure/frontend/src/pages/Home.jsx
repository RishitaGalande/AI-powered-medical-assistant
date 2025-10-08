import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Brain, Users, AlertTriangle } from 'lucide-react'

const Home = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            AI-Powered Medical Diagnosis
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instant preliminary health assessments using advanced machine learning. 
            Our AI analyzes your symptoms to provide insights and recommendations.
          </p>
        </div>
        
        <div className="flex justify-center space-x-4">
          <Link to="/diagnosis" className="btn-primary text-lg px-8 py-3 flex items-center space-x-2">
            <span>Start Diagnosis</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="card text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <Brain className="h-6 w-6 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">AI-Powered Analysis</h3>
          <p className="text-gray-600">
            Advanced machine learning algorithms analyze your symptoms and provide accurate preliminary assessments.
          </p>
        </div>

        <div className="card text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-medical-100 rounded-lg flex items-center justify-center">
            <Shield className="h-6 w-6 text-medical-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Secure & Private</h3>
          <p className="text-gray-600">
            Your health data is encrypted and processed securely. We prioritize your privacy and confidentiality.
          </p>
        </div>

        <div className="card text-center space-y-4">
          <div className="mx-auto w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
            <Users className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900">Expert Recommendations</h3>
          <p className="text-gray-600">
            Get personalized recommendations and next steps based on your symptoms and medical history.
          </p>
        </div>
      </div>

     

      {/* How It Works */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-center text-gray-900">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              1
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Input Your Symptoms</h3>
            <p className="text-gray-600">
              Tell us about your symptoms, duration, age, gender, and any pre-existing conditions.
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              2
            </div>
            <h3 className="text-xl font-semibold text-gray-900">AI Analysis</h3>
            <p className="text-gray-600">
              Our machine learning model analyzes your information and compares it with medical databases.
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
              3
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Get Results</h3>
            <p className="text-gray-600">
              Receive preliminary diagnosis, probability scores, and recommended next steps.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

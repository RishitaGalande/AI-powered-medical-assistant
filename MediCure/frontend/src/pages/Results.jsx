import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, ArrowLeft, AlertTriangle, CheckCircle, FileText } from 'lucide-react'
import jsPDF from 'jspdf'

const Results = () => {
  const navigate = useNavigate()
  const [results, setResults] = useState(null)
  const [isExporting, setIsExporting] = useState(false)

  useEffect(() => {
    const storedResults = localStorage.getItem('diagnosisResults')
    if (storedResults) {
      setResults(JSON.parse(storedResults))
    } else {
      navigate('/diagnosis')
    }
  }, [navigate])

  const getProbabilityColor = (probability) => {
    if (probability >= 80) return 'text-red-600'
    if (probability >= 60) return 'text-yellow-600'
    return 'text-green-600'
  }

  const exportToPDF = async () => {
    setIsExporting(true);
    try {
      const doc = new jsPDF();
      // ... (PDF setup code is the same)
      doc.setFontSize(20);
      doc.text('MediCure Diagnosis Report', 20, 30);
      doc.setFontSize(12);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);

      let yPosition = 60;
      // ... (Patient Info and Symptoms sections are the same)
      doc.setFontSize(14);
      doc.text('Patient Information:', 20, yPosition);
      yPosition += 10;
      doc.setFontSize(10);
      doc.text(`Age: ${results.patientInfo.age}`, 20, yPosition);
      yPosition += 7;
      doc.text(`Gender: ${results.patientInfo.gender}`, 20, yPosition);
      yPosition += 7;
      doc.text(`Duration: ${results.patientInfo.duration} days`, 20, yPosition);
      yPosition += 15;
      doc.setFontSize(14);
      doc.text('Reported Symptoms:', 20, yPosition);
      yPosition += 10;
      doc.setFontSize(10);
      results.patientInfo.symptoms.forEach(symptom => {
        doc.text(`• ${symptom}`, 20, yPosition);
        yPosition += 7;
      });
      yPosition += 10;
      
      doc.setFontSize(14);
      doc.text('Top 3 Diagnosis Results:', 20, yPosition);
      yPosition += 10;
      doc.setFontSize(10);

      // MODIFIED: Also slice the results for the PDF export
      results.predictions.slice(0, 3).forEach((prediction, index) => {
        doc.text(`${index + 1}. ${prediction.disease}`, 20, yPosition);
        yPosition += 7;
        doc.text(`   Probability: ${prediction.probability}%`, 20, yPosition);
        yPosition += 10;
      });
      
      doc.save('medicure-diagnosis-report.pdf');
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('Error exporting PDF. Please try again.');
    } finally {
      setIsExporting(false);
    }
  }

  const exportToText = () => {
    let text = 'MediCure Diagnosis Report\n';
    // ... (Patient Info and Symptoms text is the same)
    text += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    text += 'Patient Information:\n';
    text += `Age: ${results.patientInfo.age}\n`;
    text += `Gender: ${results.patientInfo.gender}\n`;
    text += `Duration: ${results.patientInfo.duration} days\n\n`;
    text += 'Reported Symptoms:\n';
    results.patientInfo.symptoms.forEach(symptom => {
      text += `• ${symptom}\n`;
    });
    text += '\n';

    text += 'Top 3 Diagnosis Results:\n';
    // MODIFIED: Also slice the results for the TXT export
    results.predictions.slice(0, 3).forEach((prediction, index) => {
      text += `${index + 1}. ${prediction.disease}\n`;
      text += `   Probability: ${prediction.probability}%\n\n`;
    });

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'medicure-diagnosis-report.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  if (!results) {
    return (
      <div className="flex justify-center items-center min-h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading results...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header and Patient Summary sections are unchanged */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate('/diagnosis')} className="btn-secondary flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Form</span>
          </button>
          <h1 className="text-4xl font-bold text-gray-900">Diagnosis Results</h1>
        </div>
        <div className="flex space-x-3">
          <button onClick={exportToText} className="btn-secondary flex items-center space-x-2">
            <FileText className="h-4 w-4" />
            <span>Export TXT</span>
          </button>
          <button onClick={exportToPDF} disabled={isExporting} className="btn-primary flex items-center space-x-2 disabled:opacity-50">
            <Download className="h-4 w-4" />
            <span>{isExporting ? 'Exporting...' : 'Export PDF'}</span>
          </button>
        </div>
      </div>
      <div className="card">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Patient Summary</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-medium text-gray-700">Age & Gender</h3>
            <p className="text-lg">{results.patientInfo.age} years old, {results.patientInfo.gender}</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-700">Symptom Duration</h3>
            <p className="text-lg">{results.patientInfo.duration} days</p>
          </div>
          <div>
            <h3 className="font-medium text-gray-700">Symptoms Reported</h3>
            <p className="text-lg">{results.patientInfo.symptoms.length} symptoms</p>
          </div>
        </div>
      </div>

      {/* Diagnosis Results */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">Top 3 Diagnosis Results</h2>
        
        {/* MODIFIED: Slice the array to get the first 3 items before mapping */}
        {results.predictions.slice(0, 3).map((prediction, index) => (
          <div key={index} className="card">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {index + 1}. {prediction.disease}
                </h3>
              </div>
              <div className="flex flex-col items-end space-y-2">
                <div className={`text-2xl font-bold ${getProbabilityColor(prediction.probability*100)}`}>
                  {prediction.probability}%
                </div>
                <div className="text-sm text-gray-500">Confidence</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recommendations section is unchanged */}
      <div className="card">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Recommended Next Steps</h2>
        <div className="space-y-4">
          {results.recommendations.length > 0 ? (
            results.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700">{recommendation}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No specific recommendations were generated.</p>
          )}
        </div>
      </div>

      {/* Urgency Indicator is unchanged to ensure high-priority warnings are always shown */}
      {results.predictions.some(p => p.probability >= 0.8) && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-red-800">High Priority</h3>
              <p className="text-red-700">
                A high probability diagnosis was found. We recommend consulting a healthcare provider for a formal diagnosis.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons are unchanged */}
      <div className="flex justify-center space-x-4">
        <button onClick={() => navigate('/diagnosis')} className="btn-secondary text-lg px-8 py-3">
          New Diagnosis
        </button>
        <button onClick={() => navigate('/')} className="btn-primary text-lg px-8 py-3">
          Back to Home
        </button>
      </div>
    </div>
  )
}

export default Results
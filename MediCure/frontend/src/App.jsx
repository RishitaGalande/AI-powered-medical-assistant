import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import DiagnosisForm from './pages/DiagnosisForm'
import Results from './pages/Results'
import Layout from './components/Layout'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diagnosis" element={<DiagnosisForm />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App

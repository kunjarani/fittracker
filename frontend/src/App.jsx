import { useState } from 'react'
import UserForm from './components/UserForm'
import Results from './components/Results'
import History from './components/History'

function App() {
  const [activeTab, setActiveTab] = useState('form')
  const [results, setResults] = useState(null)

  const handleResults = (data) => {
    setResults(data)
    setActiveTab('results')
  }

  const handleReset = () => {
    setResults(null)
    setActiveTab('form')
  }

  return (
    <div className="container">
      <div className="header">
        <h1> FitTrack</h1>
        <p>Your Personal Health Recommendation App</p>
      </div>

      <div className="card">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'form' ? 'active' : ''}`}
            onClick={() => setActiveTab('form')}
          >
            Calculate BMI
          </button>
          <button 
            className={`tab ${activeTab === 'results' ? 'active' : ''}`}
            onClick={() => setActiveTab('results')}
            disabled={!results}
          >
            Results
          </button>
          <button 
            className={`tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            History
          </button>
        </div>

        {activeTab === 'form' && <UserForm onResults={handleResults} />}
        {activeTab === 'results' && results && <Results data={results} onReset={handleReset} />}
        {activeTab === 'history' && <History />}
      </div>
    </div>
  )
}

export default App

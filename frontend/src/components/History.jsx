import { useState, useEffect } from 'react'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const API_URL = 'http://localhost:5000/api'

function History() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`${API_URL}/user/all`)
      setUsers(response.data.users)
      setLoading(false)
    } catch (err) {
      setError('Failed to load history')
      setLoading(false)
      console.error('Error:', err)
    }
  }

  const getBadgeClass = (category) => {
    const classes = {
      'Underweight': 'badge-underweight',
      'Normal': 'badge-normal',
      'Overweight': 'badge-overweight',
      'Obese': 'badge-obese'
    }
    return classes[category] || 'badge-normal'
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString()
  }

  // Prepare chart data
  const chartData = users.map((user, index) => ({
    name: user.name,
    BMI: user.bmiValue,
    index: index + 1
  }))

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        Loading history...
      </div>
    )
  }

  if (error) {
    return <div className="error">{error}</div>
  }

  if (users.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
        <p style={{ fontSize: '18px' }}>No records found yet.</p>
        <p style={{ marginTop: '10px' }}>Start by calculating your BMI!</p>
      </div>
    )
  }

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>
        BMI History ({users.length} {users.length === 1 ? 'record' : 'records'})
      </h2>

      {users.length > 1 && (
        <div className="chart-container">
          <h3 style={{ marginBottom: '20px', color: '#667eea' }}>BMI Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[15, 40]} />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="BMI" 
                stroke="#667eea" 
                strokeWidth={2}
                dot={{ fill: '#667eea', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <table className="history-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Height (cm)</th>
            <th>Weight (kg)</th>
            <th>BMI</th>
            <th>Category</th>
            <th>Activity</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td><strong>{user.name}</strong></td>
              <td>{user.age}</td>
              <td>{user.gender}</td>
              <td>{user.height}</td>
              <td>{user.weight}</td>
              <td><strong>{user.bmiValue}</strong></td>
              <td>
                <span className={`badge ${getBadgeClass(user.category)}`}>
                  {user.category}
                </span>
              </td>
              <td>{user.activityLevel}</td>
              <td style={{ fontSize: '12px', color: '#666' }}>
                {formatDate(user.date)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default History

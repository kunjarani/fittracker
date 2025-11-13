import { useState } from 'react'
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

function UserForm({ onResults }) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'M',
    height: '',
    weight: '',
    activityLevel: 'Sedentary'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Please enter your name')
      return false
    }
    if (!formData.age || formData.age < 1 || formData.age > 120) {
      setError('Please enter a valid age (1-120)')
      return false
    }
    if (!formData.height || formData.height < 50 || formData.height > 300) {
      setError('Please enter a valid height in cm (50-300)')
      return false
    }
    if (!formData.weight || formData.weight < 20 || formData.weight > 500) {
      setError('Please enter a valid weight in kg (20-500)')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    setError('')

    try {
      // Step 1: Calculate BMI
      const bmiResponse = await axios.post(`${API_URL}/bmi/calculate`, {
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight)
      })

      const { bmiValue, category } = bmiResponse.data

      // Step 2: Get suggestions
      const suggestionsResponse = await axios.post(`${API_URL}/suggestions`, {
        category,
        activityLevel: formData.activityLevel
      })

      // Step 3: Save user data
      await axios.post(`${API_URL}/user/save`, {
        name: formData.name,
        age: parseInt(formData.age),
        gender: formData.gender,
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        bmiValue,
        category,
        activityLevel: formData.activityLevel
      })

      // Pass results to parent
      onResults({
        user: formData,
        bmiValue,
        category,
        suggestions: suggestionsResponse.data
      })

    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong. Please try again.')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ marginBottom: '20px', color: '#333' }}>Enter Your Details</h2>
      
      {error && <div className="error">{error}</div>}

      <div className="form-group">
        <label htmlFor="name">Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="age">Age *</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          placeholder="Enter your age"
          min="1"
          max="120"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="gender">Gender *</label>
        <select
          id="gender"
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="M">Male</option>
          <option value="F">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="height">Height (cm) *</label>
        <input
          type="number"
          id="height"
          name="height"
          value={formData.height}
          onChange={handleChange}
          placeholder="Enter height in cm"
          min="50"
          max="300"
          step="0.1"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="weight">Weight (kg) *</label>
        <input
          type="number"
          id="weight"
          name="weight"
          value={formData.weight}
          onChange={handleChange}
          placeholder="Enter weight in kg"
          min="20"
          max="500"
          step="0.1"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="activityLevel">Activity Level *</label>
        <select
          id="activityLevel"
          name="activityLevel"
          value={formData.activityLevel}
          onChange={handleChange}
          required
        >
          <option value="Sedentary">Sedentary (Little or no exercise)</option>
          <option value="Lightly Active">Lightly Active (Exercise 1-3 days/week)</option>
          <option value="Active">Active (Exercise 3-5 days/week)</option>
          <option value="Very Active">Very Active (Exercise 6-7 days/week)</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Calculating...' : 'Calculate BMI'}
      </button>
    </form>
  )
}

export default UserForm

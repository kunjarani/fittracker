function Results({ data, onReset }) {
  const { user, bmiValue, category, suggestions } = data

  const getBadgeClass = (category) => {
    const classes = {
      'Underweight': 'badge-underweight',
      'Normal': 'badge-normal',
      'Overweight': 'badge-overweight',
      'Obese': 'badge-obese'
    }
    return classes[category] || 'badge-normal'
  }

  return (
    <div>
      <div className="bmi-result">
        <h2>Hello, {user.name}! </h2>
        <p style={{ fontSize: '18px', marginTop: '10px' }}>
          {user.age} years old • {user.gender === 'M' ? 'Male' : user.gender === 'F' ? 'Female' : 'Other'}
        </p>
        <div className="bmi-value">{bmiValue}</div>
        <div className={`bmi-category badge ${getBadgeClass(category)}`}>
          {category}
        </div>
        <p style={{ marginTop: '15px', fontSize: '16px' }}>
          Height: {user.height} cm | Weight: {user.weight} kg
        </p>
        <p style={{ fontSize: '14px', opacity: '0.9', marginTop: '10px' }}>
          Activity Level: {user.activityLevel}
        </p>
      </div>

      {suggestions.activityNote && (
        <div style={{ 
          background: '#e0f2fe', 
          padding: '15px', 
          borderRadius: '8px', 
          marginBottom: '20px',
          borderLeft: '4px solid #0284c7',
          color: '#0c4a6e'
        }}>
          <strong> Note:</strong> {suggestions.activityNote}
        </div>
      )}

      <div className="suggestions">
        <div className="suggestion-box">
          <h3> Recommended Exercises</h3>
          <ul>
            {suggestions.exercises.map((exercise, index) => (
              <li key={index}>{exercise}</li>
            ))}
          </ul>
        </div>

        <div className="suggestion-box">
          <h3> Health Recommendations</h3>
          <ul>
            {suggestions.medicines.map((medicine, index) => (
              <li key={index}>{medicine}</li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <button onClick={onReset} className="btn btn-primary">
          Calculate Again
        </button>
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '20px', 
        background: '#f8f9fa', 
        borderRadius: '8px',
        fontSize: '14px',
        color: '#666'
      }}>
        <strong> Disclaimer:</strong> This tool provides general health information only. 
        Always consult with a healthcare professional before starting any new exercise program 
        or taking supplements. The recommendations are not a substitute for professional medical advice.
      </div>
    </div>
  )
}

export default Results

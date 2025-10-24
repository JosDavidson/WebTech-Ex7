import React, { useState } from 'react';
import './CalorieTracker.css'; // Import the CSS file

// Initial state for form inputs
const initialFormState = {
  name: '',
  dailyGoal: 2000,
  breakfast: 0,
  lunch: 0,
  dinner: 0,
  snacks: 0,
};

// Initial state for results display
const initialResultState = {
  name: null,
  dailyGoal: null,
  totalConsumed: null,
  remaining: null,
};

const CalorieTracker = () => {
  // State for managing form inputs
  const [formData, setFormData] = useState(initialFormState);
  
  // State for managing calculation results and display
  const [results, setResults] = useState(initialResultState);

  // State for managing validation errors
  const [error, setError] = useState('');

  // Handler for all input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({
      ...prevData,
      [name]: value,
    }));
    // Clear the error message on user input
    setError(''); 
    // Clear results when input changes
    setResults(initialResultState); 
  };

  // --- Step 4: Validation and Calculation Logic ---
  const calculateCalories = () => {
    // Convert string inputs to numbers
    const name = formData.name.trim();
    const dailyGoal = parseInt(formData.dailyGoal);
    const breakfast = parseInt(formData.breakfast);
    const lunch = parseInt(formData.lunch);
    const dinner = parseInt(formData.dinner);
    const snacks = parseInt(formData.snacks);

    // 1. Validation (show alert if any field is empty or has negative/zero values)
    if (!name || dailyGoal <= 0 || breakfast < 0 || lunch < 0 || dinner < 0 || snacks < 0) {
      const errorMessage = "Please ensure Name is not empty, Daily Goal is positive, and all calorie inputs are non-negative numbers.";
      alert(errorMessage); // Show alert as requested
      setError(errorMessage);
      setResults(initialResultState);
      return;
    }

    // 2. Calculation
    // Total Calories Consumed = Breakfast + Lunch + Dinner + Snacks
    const totalConsumed = breakfast + lunch + dinner + snacks;
    
    // Remaining Calories = Daily Calorie Goal - Total Calories Consumed
    const remaining = dailyGoal - totalConsumed;

    // Set the results state for display
    setResults({
      name,
      dailyGoal,
      totalConsumed,
      remaining,
    });
    setError('');
  };

  // Determine the CSS class and message for remaining calories
  const getRemainingDisplay = () => {
    if (results.remaining === null) return {}; // No results yet
    
    const isExceeded = results.remaining < 0;
    const message = isExceeded 
      ? "You exceeded your daily calorie goal!" 
      : "You are within your daily goal!";

    return {
      className: isExceeded ? 'warning-red' : 'success-green',
      message: message
    };
  };

  return (
    <div className="calorie-tracker">
      <h2>Daily Calorie Tracker</h2>
      
      {/* Form Section */}
      <div className="input-section">
        <div className="form-group">
          <label htmlFor="name">User Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name} 
            onChange={handleInputChange} 
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="dailyGoal">Daily Calorie Goal</label>
          <input 
            type="number" 
            id="dailyGoal" 
            name="dailyGoal" 
            min="1"
            value={formData.dailyGoal} 
            onChange={handleInputChange} 
          />
        </div>

        {/* Calorie Inputs */}
        <p className="calorie-inputs-title">Calories Consumed:</p>
        {[
          { label: 'Breakfast', name: 'breakfast' },
          { label: 'Lunch', name: 'lunch' },
          { label: 'Dinner', name: 'dinner' },
          { label: 'Snacks', name: 'snacks' },
        ].map((meal) => (
          <div className="form-group" key={meal.name}>
            <label htmlFor={meal.name}>{meal.label} Calories</label>
            <input 
              type="number" 
              id={meal.name} 
              name={meal.name} 
              min="0"
              value={formData[meal.name]} 
              onChange={handleInputChange} 
            />
          </div>
        ))}
        
        <button className="calculate-btn" onClick={calculateCalories}>
          Calculate Calories
        </button>
      </div>

      {/* Results Section */}
      {results.totalConsumed !== null && (
        <div className="results-section">
          <h3>Tracking Summary for: {results.name}</h3>
          
          {/* Step 5: Display details dynamically */}
          <p>
            <strong>Daily Calorie Goal:</strong> <span>{results.dailyGoal} kcal</span>
          </p>
          <p>
            <strong>Total Calories Consumed:</strong> <span>{results.totalConsumed} kcal</span>
          </p>
          
          <div className={`remaining-display ${getRemainingDisplay().className}`}>
            <strong>Remaining Calories:</strong> 
            <span>{results.remaining} kcal</span>
            <p className="message">{getRemainingDisplay().message}</p>
          </div>
        </div>
      )}
      
      {/* Optional: Display error message on the page */}
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default CalorieTracker;
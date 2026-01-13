import React, { useState } from 'react';
import './SymptomInputForm.css';

const MAIN_SYMPTOMS = [
  'Headache',
  'Fever',
  'Chest Pain',
  'Cough',
  'Fatigue',
  'Nausea',
  'Dizziness',
  'Sore Throat'
];

export default function SymptomInputForm({ onAnalyze }) {
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    mainSymptom: '',
    additionalSymptoms: '',
    duration: '',
    intensity: 5
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleIntensityChange = (e) => {
    setFormData(prev => ({
      ...prev,
      intensity: parseInt(e.target.value)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.age && formData.gender && formData.mainSymptom && formData.duration) {
      onAnalyze(formData);
    }
  };

  return (
    <div className="symptom-form-container">
      <div className="form-header">
        <h2>🩺 Symptom Assessment</h2>
        <p>Please provide details about your symptoms</p>
      </div>
      
      <form onSubmit={handleSubmit} className="symptom-form">
        <div className="form-group">
          <label htmlFor="age">Age *</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={handleChange}
            min="1"
            max="120"
            required
            className="form-input"
            placeholder="Enter your age"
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
            className="form-select"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer-not-to-say">Prefer not to say</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="mainSymptom">Main Symptom *</label>
          <select
            id="mainSymptom"
            name="mainSymptom"
            value={formData.mainSymptom}
            onChange={handleChange}
            required
            className="form-select"
          >
            <option value="">Select main symptom</option>
            {MAIN_SYMPTOMS.map(symptom => (
              <option key={symptom} value={symptom}>{symptom}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="additionalSymptoms">Additional Symptoms</label>
          <input
            type="text"
            id="additionalSymptoms"
            name="additionalSymptoms"
            value={formData.additionalSymptoms}
            onChange={handleChange}
            className="form-input"
            placeholder="e.g., Fever, Fatigue, Nausea (comma-separated)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="duration">Duration *</label>
          <select
            id="duration"
            name="duration"
            value={formData.duration}
            onChange={handleChange}
            required
            className="form-select"
          >
            <option value="">Select duration</option>
            <option value="0.5">Less than 1 hour</option>
            <option value="1">1-6 hours</option>
            <option value="12">12-24 hours</option>
            <option value="2">1-2 days</option>
            <option value="3">2-3 days</option>
            <option value="7">3-7 days</option>
            <option value="14">1-2 weeks</option>
            <option value="30">More than 2 weeks</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="intensity">
            Intensity: {formData.intensity}/10
          </label>
          <input
            type="range"
            id="intensity"
            name="intensity"
            min="1"
            max="10"
            value={formData.intensity}
            onChange={handleIntensityChange}
            className="form-slider"
          />
          <div className="slider-labels">
            <span>Mild</span>
            <span>Severe</span>
          </div>
        </div>

        <button type="submit" className="analyze-button">
          🔍 Analyze Symptoms
        </button>
      </form>
    </div>
  );
}


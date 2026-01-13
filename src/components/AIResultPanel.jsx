import React from 'react';
import './AIResultPanel.css';

const URGENCY_CONFIG = {
  'home_care': {
    label: 'Home Care',
    emoji: '🟢',
    color: '#10b981',
    bgColor: '#d1fae5'
  },
  'gp_visit': {
    label: 'Consult a GP',
    emoji: '🟡',
    color: '#f59e0b',
    bgColor: '#fef3c7'
  },
  'emergency': {
    label: 'Emergency Care',
    emoji: '🔴',
    color: '#ef4444',
    bgColor: '#fee2e2'
  }
};

export default function AIResultPanel({ result, isLoading }) {
  if (isLoading) {
    return (
      <div className="result-panel-container">
        <div className="loading-container">
          <div className="ai-loader">
            <div className="pulse-circle"></div>
            <div className="pulse-circle delay-1"></div>
            <div className="pulse-circle delay-2"></div>
          </div>
          <h3>Analyzing symptoms using MediTriage AI...</h3>
          <p className="loading-subtext">Processing Bayesian networks and transformer reasoning</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="result-panel-container">
        <div className="empty-state">
          <div className="empty-icon">🩺</div>
          <h3>Ready to Analyze</h3>
          <p>Fill out the symptom form and click "Analyze Symptoms" to receive AI-powered triage assessment.</p>
        </div>
      </div>
    );
  }

  const urgencyConfig = URGENCY_CONFIG[result.urgency] || URGENCY_CONFIG['home_care'];

  return (
    <div className="result-panel-container">
      <div className="result-content">
        <div className="result-header">
          <h2>AI Diagnostic Result</h2>
        </div>

        <div className="result-card condition-card">
          <div className="card-icon">🧠</div>
          <div className="card-content">
            <h3>Likely Condition</h3>
            <p className="condition-name">{result.condition}</p>
          </div>
        </div>

        <div className="result-card probability-card">
          <div className="card-icon">📊</div>
          <div className="card-content">
            <h3>Probability Estimate</h3>
            <div className="probability-display">
              <span className="probability-value">{result.probability}%</span>
              <div className="probability-bar">
                <div 
                  className="probability-fill" 
                  style={{ width: `${result.probability}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        <div 
          className="result-card urgency-card"
          style={{ 
            borderColor: urgencyConfig.color,
            backgroundColor: urgencyConfig.bgColor
          }}
        >
          <div className="card-icon">🚨</div>
          <div className="card-content">
            <h3>Urgency Level</h3>
            <p className="urgency-label" style={{ color: urgencyConfig.color }}>
              {urgencyConfig.emoji} {urgencyConfig.label}
            </p>
          </div>
        </div>

        <div className="result-card recommendation-card">
          <div className="card-icon">💡</div>
          <div className="card-content">
            <h3>AI Recommendation</h3>
            <p className="recommendation-text">{result.recommendation}</p>
          </div>
        </div>

        <div className="medical-disclaimer">
          <div className="disclaimer-icon">⚕️</div>
          <p>
            <strong>Medical Disclaimer:</strong> This tool provides educational information only 
            and is not a substitute for professional medical advice, diagnosis, or treatment. 
            For emergencies, contact a licensed medical provider immediately. 
            Always seek the advice of your physician or other qualified health provider with 
            any questions you may have regarding a medical condition.
          </p>
        </div>
      </div>
    </div>
  );
}


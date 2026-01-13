import React, { useState, useEffect } from 'react';
import SymptomInputForm from './components/SymptomInputForm';
import AIResultPanel from './components/AIResultPanel';
import RecentAnalysesSidebar from './components/RecentAnalysesSidebar';
import { analyzeSymptoms } from './utils/diagnosticAI';
import './App.css';

const STORAGE_KEY = 'meditriage_history';

export default function App() {
  const [currentResult, setCurrentResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const storedHistory = localStorage.getItem(STORAGE_KEY);
    if (storedHistory) {
      try {
        setHistory(JSON.parse(storedHistory));
      } catch (e) {
        console.error('Error loading history:', e);
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    if (history.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } else {
      // Clear localStorage if history is empty
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [history]);

  const handleAnalyze = (formData) => {
    setIsLoading(true);
    setCurrentResult(null);

    // Simulate AI processing delay (2 seconds)
    setTimeout(() => {
      const result = analyzeSymptoms(formData);
      setCurrentResult(result);
      setIsLoading(false);

      // Add to history (most recent first)
      setHistory(prev => [result, ...prev].slice(0, 10)); // Keep last 10
    }, 2000);
  };

  const handleSelectAnalysis = (analysis) => {
    setCurrentResult(analysis);
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all analysis history?')) {
      setHistory([]);
      localStorage.removeItem(STORAGE_KEY);
      setCurrentResult(null);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">🩺</span>
            MediTriage AI
          </h1>
          <p className="app-subtitle">Intelligent Symptom Assessment Assistant</p>
        </div>
      </header>

      <main className="app-main">
        <div className="main-content">
          <div className="left-panel">
            <SymptomInputForm onAnalyze={handleAnalyze} />
          </div>
          <div className="right-panel">
            <AIResultPanel result={currentResult} isLoading={isLoading} />
          </div>
        </div>
        <div className="sidebar-panel">
          <RecentAnalysesSidebar
            history={history}
            onSelectAnalysis={handleSelectAnalysis}
            onClearHistory={handleClearHistory}
          />
        </div>
      </main>

      <footer className="app-footer">
        <p className="footer-text">© 2025 MediTriage AI | AI-Powered Symptom Guidance</p>
        <p className="footer-tagline">Empowering patients through intelligent care.</p>
      </footer>
    </div>
  );
}


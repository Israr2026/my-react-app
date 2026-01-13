import React from 'react';
import './RecentAnalysesSidebar.css';

const URGENCY_EMOJI = {
  'home_care': '🟢',
  'gp_visit': '🟡',
  'emergency': '🔴'
};

export default function RecentAnalysesSidebar({ history, onSelectAnalysis, onClearHistory }) {
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="sidebar-container">
      <div className="sidebar-header">
        <h3>📋 Recent Analyses</h3>
        {history.length > 0 && (
          <button onClick={onClearHistory} className="clear-button" title="Clear history">
            Clear
          </button>
        )}
      </div>
      
      <div className="sidebar-content">
        {history.length === 0 ? (
          <div className="empty-history">
            <div className="empty-icon">📭</div>
            <p>No analysis history yet</p>
            <p className="empty-subtext">Your symptom assessments will appear here</p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((analysis, index) => (
              <div
                key={index}
                className="history-item"
                onClick={() => onSelectAnalysis(analysis)}
              >
                <div className="history-item-header">
                  <span className="urgency-badge">
                    {URGENCY_EMOJI[analysis.urgency] || '🟢'}
                  </span>
                  <span className="history-condition">{analysis.condition}</span>
                </div>
                <div className="history-item-footer">
                  <span className="history-time">{formatTimestamp(analysis.timestamp)}</span>
                  <span className="history-probability">{analysis.probability}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


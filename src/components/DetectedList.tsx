import type { DetectedNumber } from '../types';
import './DetectedList.css';

interface DetectedListProps {
  items: DetectedNumber[];
  onRemove: (index: number) => void;
  onClearAll: () => void;
}

export function DetectedList({ items, onRemove, onClearAll }: DetectedListProps) {
  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <div className="detected-list">
      <div className="list-header">
        <h2>Detected Numbers ({items.length})</h2>
        {items.length > 0 && (
          <button
            onClick={onClearAll}
            className="btn-clear-all"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="list-container">
        {items.length === 0 ? (
          <div className="empty-state">
            No numbers detected yet
          </div>
        ) : (
          <ul className="list">
            {items.map((item, index) => (
              <li key={index} className="list-item">
                <div className="item-number">{item.value}</div>
                <div className="item-details">
                  <div className="item-transcript">{item.transcript}</div>
                  <div className="item-meta">
                    {formatTime(item.timestamp)} • {Math.round(item.confidence * 100)}%
                  </div>
                </div>
                <button
                  onClick={() => onRemove(index)}
                  className="btn-remove"
                  aria-label="Remove"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

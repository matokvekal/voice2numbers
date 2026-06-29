import { useState } from 'react';
import './ValidationPanel.css';

export interface ValidationRules {
  validateNumbers: boolean;
  validateRange: boolean;
  validateList: boolean;
  numberList: number[];
}

interface ValidationPanelProps {
  rules: ValidationRules;
  onChange: (rules: ValidationRules) => void;
}

export function ValidationPanel({ rules, onChange }: ValidationPanelProps) {
  const [listInput, setListInput] = useState('');
  const [showHelp, setShowHelp] = useState(false);

  const handleToggleNumbers = () => {
    onChange({
      ...rules,
      validateNumbers: !rules.validateNumbers,
    });
  };

  const handleToggleRange = () => {
    onChange({
      ...rules,
      validateRange: !rules.validateRange,
    });
  };

  const handleToggleList = () => {
    onChange({
      ...rules,
      validateList: !rules.validateList,
    });
  };

  const handleAddToList = () => {
    if (listInput.trim() === '') return;

    const newNumbers = listInput
      .split(/[,\s]+/)
      .map(n => parseInt(n.trim(), 10))
      .filter(n => !isNaN(n) && n >= 0 && n <= 9999);

    const combined = [...new Set([...rules.numberList, ...newNumbers])].sort(
      (a, b) => a - b
    );

    onChange({
      ...rules,
      numberList: combined,
    });

    setListInput('');
  };

  const handleRemoveFromList = (num: number) => {
    onChange({
      ...rules,
      numberList: rules.numberList.filter(n => n !== num),
    });
  };

  const handleClearList = () => {
    onChange({
      ...rules,
      numberList: [],
    });
  };

  return (
    <div className="validation-panel">
      <div className="validation-header">
        <h3>✓ Validation Settings</h3>
        <button
          className="help-btn"
          onClick={() => setShowHelp(!showHelp)}
          title="Show/hide help"
        >
          ?
        </button>
      </div>

      {showHelp && (
        <div className="validation-help">
          <p>
            <strong>No validation:</strong> All numbers accepted<br />
            <strong>Validations:</strong> Only accept numbers matching the selected rules
          </p>
        </div>
      )}

      <div className="validation-checkboxes">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={rules.validateNumbers}
            onChange={handleToggleNumbers}
            className="checkbox-input"
          />
          <span className="checkbox-text">Just numbers (no text)</span>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={rules.validateRange}
            onChange={handleToggleRange}
            className="checkbox-input"
          />
          <span className="checkbox-text">Range 0 - 9999</span>
        </label>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={rules.validateList}
            onChange={handleToggleList}
            className="checkbox-input"
          />
          <span className="checkbox-text">In custom list</span>
        </label>
      </div>

      {rules.validateList && (
        <div className="validation-list-section">
          <label className="list-input-label">Add numbers (comma or space separated):</label>
          <div className="list-input-group">
            <input
              type="text"
              value={listInput}
              onChange={(e) => setListInput(e.target.value)}
              placeholder="e.g. 123, 456, 789"
              className="list-input"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddToList();
                }
              }}
            />
            <button onClick={handleAddToList} className="btn-add-to-list">
              Add
            </button>
          </div>

          <div className="list-display">
            <div className="list-header">
              <span>Valid numbers: {rules.numberList.length}</span>
              {rules.numberList.length > 0 && (
                <button onClick={handleClearList} className="btn-clear-list">
                  Clear
                </button>
              )}
            </div>

            {rules.numberList.length > 0 ? (
              <div className="numbers-grid">
                {rules.numberList.map((num) => (
                  <div key={num} className="number-tag">
                    <span>{num}</span>
                    <button
                      onClick={() => handleRemoveFromList(num)}
                      className="btn-remove-tag"
                      title="Remove"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-list">No numbers added yet</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

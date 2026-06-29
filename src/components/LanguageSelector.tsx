import type { Language } from '../types';
import './LanguageSelector.css';

interface LanguageSelectorProps {
  value: Language;
  onChange: (language: Language) => void;
}

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div className="language-selector">
      <label className="selector-label">Language</label>
      <div className="selector-buttons">
        <button
          className={`language-btn ${value === 'en' ? 'active' : ''}`}
          onClick={() => onChange('en')}
        >
          English
        </button>
        <button
          className={`language-btn ${value === 'he' ? 'active' : ''}`}
          onClick={() => onChange('he')}
        >
          עברית
        </button>
      </div>
    </div>
  );
}

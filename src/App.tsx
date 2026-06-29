import { useState } from 'react';
import type { Language, DetectedNumber } from './types';
import { VoiceInput } from './components/VoiceInput';
import { DetectedList } from './components/DetectedList';
import { LanguageSelector } from './components/LanguageSelector';
import { ModelSelector, type ModelType } from './components/ModelSelector';
import { DiagnosticsPanel } from './components/DiagnosticsPanel';
import { VoiceIndicator } from './components/VoiceIndicator';
import { ValidationPanel, type ValidationRules } from './components/ValidationPanel';
import './App.css';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [model, setModel] = useState<ModelType>('webspeech');
  const [detectedNumbers, setDetectedNumbers] = useState<DetectedNumber[]>([]);
  const [validationRules, setValidationRules] = useState<ValidationRules>({
    validateNumbers: false,
    validateRange: false,
    validateList: false,
    numberList: [],
  });

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  const handleModelChange = (newModel: ModelType) => {
    setModel(newModel);
  };

  const handleNumberDetected = (item: DetectedNumber) => {
    // Check if any validation is enabled
    const hasAnyValidation =
      validationRules.validateNumbers ||
      validationRules.validateRange ||
      validationRules.validateList;

    // If validations are enabled, check each one
    if (hasAnyValidation) {
      // Must pass ALL enabled validations

      // Validation 1: Just numbers
      if (validationRules.validateNumbers) {
        if (item.value === null || item.value === undefined || isNaN(item.value)) {
          console.log(`❌ REJECTED: Not a valid number`);
          return;
        }
      }

      // Validation 2: Range 0-9999
      if (validationRules.validateRange) {
        if (item.value < 0 || item.value > 9999) {
          console.log(`❌ REJECTED: ${item.value} out of range (0-9999)`);
          return;
        }
      }

      // Validation 3: In custom list
      if (validationRules.validateList) {
        // If list is empty and validation is ON, reject everything
        if (validationRules.numberList.length === 0) {
          console.log(`❌ REJECTED: Validation list is empty, no numbers allowed`);
          return;
        }
        // Check if number is in the list
        if (!validationRules.numberList.includes(item.value)) {
          console.log(`❌ REJECTED: ${item.value} not in validation list`);
          return;
        }
      }
    }

    // Number passed all validations - add to list
    console.log(`✅ ACCEPTED: ${item.value}`);
    setDetectedNumbers((prev) => [item, ...prev]);
  };

  const handleRemove = (index: number) => {
    setDetectedNumbers((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearAll = () => {
    setDetectedNumbers([]);
  };

  return (
    <div className="app">
      <main className="app-main">
        <div className="content-section">
          <VoiceIndicator />
          <ModelSelector value={model} onChange={handleModelChange} />
          <LanguageSelector value={language} onChange={handleLanguageChange} />
          <ValidationPanel rules={validationRules} onChange={setValidationRules} />
          <VoiceInput
            technology="webspeech"
            language={language}
            validationRules={validationRules}
            onNumberDetected={handleNumberDetected}
          />
          <DetectedList
            items={detectedNumbers}
            onRemove={handleRemove}
            onClearAll={handleClearAll}
          />
        </div>
      </main>

      <DiagnosticsPanel />
    </div>
  );
}

export default App;

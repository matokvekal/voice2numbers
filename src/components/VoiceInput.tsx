import { useState, useRef, useEffect } from 'react';
import type { Language, DetectedNumber, TechnologyEngine } from '../types';
import type { ValidationRules } from './ValidationPanel';
import { extractNumbers } from '../parser/numberParser';
import './VoiceInput.css';

interface VoiceInputProps {
  language: Language;
  technology: TechnologyEngine;
  validationRules: ValidationRules;
  onNumberDetected: (item: DetectedNumber) => void;
}

export function VoiceInput({ language, technology, validationRules, onNumberDetected }: VoiceInputProps) {
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [currentNumber, setCurrentNumber] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [status, setStatus] = useState('Ready');
  const [debugLog, setDebugLog] = useState<string[]>([]);
  const recognitionRef = useRef<any>(null);

  // Check if number passes validation
  const isNumberValid = (number: number): boolean => {
    const hasAnyValidation =
      validationRules.validateNumbers ||
      validationRules.validateRange ||
      validationRules.validateList;

    if (!hasAnyValidation) return true; // No validation = accept all

    if (validationRules.validateNumbers) {
      if (isNaN(number)) return false;
    }

    if (validationRules.validateRange) {
      if (number < 0 || number > 9999) return false;
    }

    if (validationRules.validateList) {
      if (validationRules.numberList.length === 0) return false;
      if (!validationRules.numberList.includes(number)) return false;
    }

    return true;
  };

  useEffect(() => {
    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setStatus('⚠️ Browser not supported');
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = language === 'en' ? 'en-US' : 'he-IL';

      recognition.onstart = () => {
        setIsListening(true);
        setStatus('🎤 Listening...');
      };

      recognition.onend = () => {
        setIsListening(false);
        setStatus('Ready');
      };

      recognition.onresult = (event: any) => {
        for (let i = event.results.length - 1; i < event.results.length; i++) {
          const result = event.results[i];
          if (!result || !result[0]) continue;

          const transcript = result[0].transcript || '';
          const confidence = result[0].confidence || 0;
          const isFinal = result.isFinal;

          // Log debug info
          const log = `[${isFinal ? 'FINAL' : 'interim'}] "${transcript}" (${Math.round(confidence * 100)}%)`;
          setDebugLog(prev => [...prev.slice(-4), log]);
          console.log(log);

          if (isFinal && transcript.trim()) {
            setCurrentTranscript(transcript);

            const numbers = extractNumbers(transcript, language);
            console.log(`Extracted numbers from "${transcript}":`, numbers, `Language: ${language}`);

            if (numbers.length > 0) {
              const number = numbers[0];

              // Check if number passes validation
              if (isNumberValid(number)) {
                setCurrentNumber(String(number));
                onNumberDetected({
                  value: number,
                  transcript,
                  timestamp: Date.now(),
                  confidence,
                  engine: technology,
                });
              } else {
                // Number rejected by validation - clear display
                setCurrentNumber('');
                console.log(`Validation rejected: ${number}`);
              }
            } else {
              console.log('No numbers extracted');
            }
          }
        }
      };

      recognition.onerror = (event: any) => {
        const error = event.error || 'unknown';
        setStatus(`⚠️ ${error}`);
      };

      recognitionRef.current = recognition;
    } catch (error) {
      setStatus('⚠️ Setup failed');
      console.error('Init error:', error);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [language, technology, onNumberDetected]);

  const handleStart = () => {
    if (recognitionRef.current && !isListening) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.error('Start error:', error);
      }
    }
  };

  const handleStop = () => {
    if (recognitionRef.current && isListening) {
      try {
        recognitionRef.current.stop();
      } catch (error) {
        console.error('Stop error:', error);
      }
    }
  };

  const handleClear = () => {
    setCurrentTranscript('');
    setCurrentNumber('');
  };

  return (
    <div className="voice-input">
      <div className="status-display">
        <span className={`status-indicator ${isListening ? 'listening' : ''}`}></span>
        <span className="status-text">{status}</span>
      </div>

      <div className="controls">
        <button
          onClick={handleStart}
          className="btn btn-primary"
          disabled={isListening}
        >
          Start
        </button>
        <button
          onClick={handleStop}
          className="btn btn-secondary"
          disabled={!isListening}
        >
          Stop
        </button>
        <button
          onClick={handleClear}
          className="btn btn-tertiary"
        >
          Clear
        </button>
      </div>

      <div className="display">
        <div className={`number-display ${currentNumber ? '' : 'empty'}`}>
          {currentNumber || '---'}
        </div>
        <div className="transcript-display">
          {currentTranscript || 'Tap Start and speak a number'}
        </div>
      </div>

      {debugLog.length > 0 && (
        <div className="debug-panel">
          <div className="debug-header">📊 Voice Input Debug</div>
          <div className="debug-log">
            {debugLog.map((log, i) => (
              <div key={i} className="debug-line">
                {log}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

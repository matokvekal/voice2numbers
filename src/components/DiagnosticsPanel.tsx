import { useState } from 'react';
import './DiagnosticsPanel.css';

interface DiagnosticResult {
  name: string;
  status: 'ok' | 'warning' | 'error';
  message: string;
}

export function DiagnosticsPanel() {
  const [results, setResults] = useState<DiagnosticResult[]>([]);
  const [isChecking, setIsChecking] = useState(false);
  const [showDiagnostics, setShowDiagnostics] = useState(false);

  const runDiagnostics = async () => {
    setIsChecking(true);
    const checks: DiagnosticResult[] = [];

    // Check Web Speech API
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      checks.push({
        name: 'Web Speech API',
        status: 'ok',
        message: 'Supported ✓',
      });
    } else {
      checks.push({
        name: 'Web Speech API',
        status: 'error',
        message: 'Not supported - try Chrome or Edge',
      });
    }

    // Check microphone
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      checks.push({
        name: 'Microphone Access',
        status: 'ok',
        message: 'Microphone accessible ✓',
      });
    } catch (error) {
      checks.push({
        name: 'Microphone Access',
        status: 'error',
        message: `Permission denied or unavailable: ${error instanceof Error ? error.message : 'Unknown'}`,
      });
    }

    // Check AudioContext
    try {
      const AudioContext = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (AudioContext) {
        const ctx = new AudioContext();
        if (ctx.state === 'running' || ctx.state === 'suspended') {
          checks.push({
            name: 'Audio Processing',
            status: 'ok',
            message: `AudioContext supported (${ctx.state}) ✓`,
          });
        }
      } else {
        throw new Error('AudioContext not available');
      }
    } catch (error) {
      checks.push({
        name: 'Audio Processing',
        status: 'warning',
        message: 'Limited audio processing',
      });
    }

    // Check browser
    const browser = /Chrome/.test(navigator.userAgent)
      ? 'Chrome'
      : /Firefox/.test(navigator.userAgent)
      ? 'Firefox'
      : /Safari/.test(navigator.userAgent)
      ? 'Safari'
      : 'Other';

    checks.push({
      name: 'Browser',
      status: browser === 'Chrome' || browser === 'Firefox' ? 'ok' : 'warning',
      message: `${browser} ${browser === 'Chrome' ? '✓ Best support' : browser === 'Firefox' ? '✓ Good support' : '⚠ Limited support'}`,
    });

    setResults(checks);
    setIsChecking(false);
  };

  return (
    <div className="diagnostics-panel">
      <button
        className="diagnostics-toggle"
        onClick={() => {
          setShowDiagnostics(!showDiagnostics);
          if (!showDiagnostics && results.length === 0) {
            runDiagnostics();
          }
        }}
      >
        ⚙️ {showDiagnostics ? 'Hide' : 'Show'} Settings
      </button>

      {showDiagnostics && (
        <div className="diagnostics-content">
          <h3>System Check</h3>

          {results.length === 0 ? (
            <button
              className="diagnostics-btn"
              onClick={runDiagnostics}
              disabled={isChecking}
            >
              {isChecking ? 'Checking...' : 'Run Diagnostics'}
            </button>
          ) : (
            <div className="diagnostics-results">
              {results.map((result, i) => (
                <div key={i} className={`diagnostic-item ${result.status}`}>
                  <span className={`status-icon ${result.status}`}>
                    {result.status === 'ok' ? '✓' : result.status === 'warning' ? '⚠' : '✗'}
                  </span>
                  <div className="diagnostic-text">
                    <span className="diagnostic-name">{result.name}</span>
                    <span className="diagnostic-message">{result.message}</span>
                  </div>
                </div>
              ))}

              <div className="diagnostics-info">
                <h4>Troubleshooting:</h4>
                <ul>
                  <li>✓ Use <strong>Chrome</strong> or <strong>Edge</strong> for best support</li>
                  <li>✓ Allow microphone access when browser asks</li>
                  <li>✓ Check system microphone works (Settings → Sound)</li>
                  <li>✓ Try plugging in a microphone/headset</li>
                  <li>✓ Restart browser if permissions changed</li>
                </ul>
              </div>

              <button
                className="diagnostics-btn secondary"
                onClick={runDiagnostics}
              >
                Re-run Check
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

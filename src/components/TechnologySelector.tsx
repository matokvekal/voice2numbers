import { useState } from 'react';
import type { Language } from '../types';
import './TechnologySelector.css';

export type TechnologyType = 'webspeech' | 'google-cloud' | 'moonshine' | 'whisper';

interface TechnologySelectorProps {
  value: TechnologyType;
  onChange: (tech: TechnologyType) => void;
  language: Language;
}

interface TechInfo {
  id: TechnologyType;
  name: string;
  provider: string;
  status: 'available' | 'downloading' | 'experimental' | 'coming-soon';
  description: string;
  pros: string[];
  cons: string[];
  offlineCapable: boolean;
  latency: string;
  accuracy: string;
}

const technologies: Record<TechnologyType, TechInfo> = {
  'webspeech': {
    id: 'webspeech',
    name: 'Web Speech API',
    provider: 'Browser Native',
    status: 'available',
    description: 'Native browser speech recognition. Works offline in Chrome/Edge. Uses device microphone.',
    pros: [
      'No model download needed',
      'Fully offline in Chrome',
      'Low latency (<100ms)',
      'Works on mobile',
      'No API key required',
    ],
    cons: [
      'Limited language support',
      'Accuracy varies by browser',
      'Not available in all browsers',
      'No real-time confidence updates',
    ],
    offlineCapable: true,
    latency: '<100ms',
    accuracy: '85-90%',
  },
  'google-cloud': {
    id: 'google-cloud',
    name: 'Google Cloud Speech-to-Text',
    provider: 'Google Cloud (2024)',
    status: 'coming-soon',
    description: 'Google\'s enterprise-grade speech recognition with streaming support and real-time processing.',
    pros: [
      'Highest accuracy (95%+)',
      'Real-time streaming',
      'Multiple language support',
      'Speaker diarization',
      'Accent adaptation',
      'Profanity filtering',
    ],
    cons: [
      'Requires internet connection',
      'API quota limits',
      'Needs Google Cloud credentials',
      'Per-request costs',
      'Processing latency (500ms+)',
    ],
    offlineCapable: false,
    latency: '500-1000ms',
    accuracy: '95%+',
  },
  'moonshine': {
    id: 'moonshine',
    name: 'Moonshine',
    provider: 'Leitmotif (2024)',
    status: 'experimental',
    description: 'Lightweight offline speech recognition model optimized for edge devices. ~20MB model size.',
    pros: [
      'Fully offline',
      'Small model (~20MB)',
      'Fast inference',
      'Low power consumption',
      'Works on mobile',
      'Multi-language support',
    ],
    cons: [
      'Model still downloading',
      'Moderate accuracy (80-85%)',
      'Early-stage technology',
      'Limited tested scenarios',
    ],
    offlineCapable: true,
    latency: '200-300ms',
    accuracy: '80-85%',
  },
  'whisper': {
    id: 'whisper',
    name: 'Whisper Tiny',
    provider: 'OpenAI (2023)',
    status: 'experimental',
    description: 'OpenAI\'s lightweight Whisper model. Smallest variant (~75MB) supports 99 languages.',
    pros: [
      'Fully offline',
      'Multilingual (99 languages)',
      'Robust to accents',
      'No fine-tuning needed',
      'Handles background noise',
    ],
    cons: [
      'Large model (~75MB)',
      'Slow inference (3-5s per audio)',
      'High memory usage',
      'Browser support limited',
      'WebGPU acceleration needed',
    ],
    offlineCapable: true,
    latency: '3-5s',
    accuracy: '90-92%',
  },
};

export function TechnologySelector({
  value,
  onChange,
}: TechnologySelectorProps) {
  const [expandedTech, setExpandedTech] = useState<TechnologyType | null>('webspeech');
  const expanded = technologies[expandedTech || value];

  const getStatusColor = (status: TechInfo['status']) => {
    switch (status) {
      case 'available':
        return '#4caf50';
      case 'downloading':
        return '#ff9800';
      case 'experimental':
        return '#2196f3';
      case 'coming-soon':
        return '#9e9e9e';
      default:
        return '#999';
    }
  };

  const getStatusLabel = (status: TechInfo['status']) => {
    switch (status) {
      case 'available':
        return '✓ Ready';
      case 'downloading':
        return '⬇ Downloading';
      case 'experimental':
        return '⚗ Experimental';
      case 'coming-soon':
        return '⏳ Coming Soon';
      default:
        return 'Unknown';
    }
  };

  return (
    <div className="technology-selector">
      <div className="selector-header">
        <h2>Speech Recognition Engine</h2>
        <p>Choose a technology to test</p>
      </div>

      <div className="tech-grid">
        {Object.values(technologies).map((t) => (
          <button
            key={t.id}
            className={`tech-card ${value === t.id ? 'active' : ''} ${t.status === 'coming-soon' ? 'disabled' : ''}`}
            onClick={() => {
              if (t.status !== 'coming-soon') {
                onChange(t.id);
              }
              setExpandedTech(t.id);
            }}
            disabled={t.status === 'coming-soon'}
          >
            <div className="tech-card-header">
              <div>
                <h3>{t.name}</h3>
                <p className="tech-provider">{t.provider}</p>
              </div>
              <div
                className="tech-status"
                style={{ backgroundColor: getStatusColor(t.status) }}
              >
                {getStatusLabel(t.status)}
              </div>
            </div>
            <p className="tech-description">{t.description}</p>
            <div className="tech-specs">
              <div className="spec">
                <span className="spec-label">Latency</span>
                <span className="spec-value">{t.latency}</span>
              </div>
              <div className="spec">
                <span className="spec-label">Accuracy</span>
                <span className="spec-value">{t.accuracy}</span>
              </div>
              <div className="spec">
                <span className="spec-label">Offline</span>
                <span className="spec-value">{t.offlineCapable ? '✓' : '✗'}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {expandedTech && (
        <div className="tech-details">
          <div className="details-header">
            <h3>{expanded.name}</h3>
            <span
              className="details-status"
              style={{ backgroundColor: getStatusColor(expanded.status) }}
            >
              {getStatusLabel(expanded.status)}
            </span>
          </div>

          <div className="details-content">
            <div className="details-section">
              <h4>How it works</h4>
              <p>{expanded.description}</p>
            </div>

            <div className="details-grid">
              <div className="details-subsection">
                <h4>✓ Advantages</h4>
                <ul>
                  {expanded.pros.map((pro, i) => (
                    <li key={i}>{pro}</li>
                  ))}
                </ul>
              </div>

              <div className="details-subsection">
                <h4>✗ Limitations</h4>
                <ul>
                  {expanded.cons.map((con, i) => (
                    <li key={i}>{con}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="details-specs">
              <div className="spec-row">
                <span>Latency:</span>
                <strong>{expanded.latency}</strong>
              </div>
              <div className="spec-row">
                <span>Expected Accuracy:</span>
                <strong>{expanded.accuracy}</strong>
              </div>
              <div className="spec-row">
                <span>Offline Capable:</span>
                <strong>{expanded.offlineCapable ? 'Yes ✓' : 'No ✗'}</strong>
              </div>
              <div className="spec-row">
                <span>Language Support:</span>
                <strong>{expanded.id === 'webspeech' ? 'Limited' : 'Multi-language'}</strong>
              </div>
            </div>

            {expanded.status === 'available' && (
              <div className="details-action">
                <span className="ready-indicator">Ready to use • No setup required</span>
              </div>
            )}

            {expanded.status === 'experimental' && (
              <div className="details-action experimental">
                <span>
                  Experimental • May have bugs • Report issues for improvement
                </span>
              </div>
            )}

            {expanded.status === 'downloading' && (
              <div className="details-action downloading">
                <span>Downloading model... This may take a few minutes</span>
              </div>
            )}

            {expanded.status === 'coming-soon' && (
              <div className="details-action coming-soon">
                <span>Coming in the next update</span>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="selector-info">
        <div className="info-box">
          <h4>📱 Mobile Recommendation</h4>
          <p>
            For mobile browsers: Web Speech API is most reliable. It works offline and
            has lowest power consumption.
          </p>
        </div>
        <div className="info-box">
          <h4>🌐 For Best Accuracy</h4>
          <p>
            Google Cloud Speech-to-Text (coming soon) offers highest accuracy but
            requires internet connection and API credentials.
          </p>
        </div>
        <div className="info-box">
          <h4>⚡ For Offline Performance</h4>
          <p>
            Moonshine balances model size, accuracy, and speed. Perfect for on-device
            processing without internet.
          </p>
        </div>
      </div>
    </div>
  );
}

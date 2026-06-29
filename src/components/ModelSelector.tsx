import './ModelSelector.css';

export type ModelType = 'webspeech' | 'moonshine' | 'whisper' | 'google';

interface ModelSelectorProps {
  value: ModelType;
  onChange: (model: ModelType) => void;
}

interface ModelInfo {
  id: ModelType;
  name: string;
  status: 'ready' | 'coming';
  description: string;
}

const models: ModelInfo[] = [
  {
    id: 'webspeech',
    name: 'Web Speech',
    status: 'ready',
    description: 'Fast, offline, browser-native',
  },
  {
    id: 'moonshine',
    name: 'Moonshine',
    status: 'coming',
    description: 'Lightweight ML model',
  },
  {
    id: 'whisper',
    name: 'Whisper',
    status: 'coming',
    description: '99 languages support',
  },
  {
    id: 'google',
    name: 'Google Cloud',
    status: 'coming',
    description: 'Highest accuracy',
  },
];

export function ModelSelector({ value, onChange }: ModelSelectorProps) {
  return (
    <div className="model-selector">
      <label className="selector-label">Speech Model</label>
      <div className="model-buttons">
        {models.map((model) => (
          <button
            key={model.id}
            className={`model-btn ${value === model.id ? 'active' : ''} ${model.status}`}
            onClick={() => {
              if (model.status === 'ready') {
                onChange(model.id);
              }
            }}
            disabled={model.status === 'coming'}
            title={model.description}
          >
            <span className="model-name">{model.name}</span>
            {model.status === 'coming' && <span className="model-badge">Soon</span>}
            {model.status === 'ready' && <span className="model-badge ready">✓</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

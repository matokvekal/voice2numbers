export type Language = 'en' | 'he';
export type TechnologyEngine = 'webspeech' | 'google-cloud' | 'moonshine' | 'whisper';

export interface SpeechEngine {
  initialize(): Promise<void>;
  start(): Promise<void>;
  stop(): Promise<void>;
  destroy(): Promise<void>;
  setLanguage(language: Language): void;
  onTranscript(callback: (result: TranscriptResult) => void): void;
  getStatus(): string;
}

export interface TranscriptResult {
  transcript: string;
  numbers: number[];
  confidence: number;
  processingTime: number;
  engine: TechnologyEngine;
}

export interface WorkerMessage {
  type: 'start' | 'stop' | 'init' | 'setLanguage' | 'setEngine' | 'clear';
  language?: Language;
  engine?: TechnologyEngine;
}

export interface WorkerResponse {
  type: 'transcript' | 'numbers' | 'error' | 'ready' | 'listening' | 'stopped' | 'engine-status';
  transcript?: string;
  numbers?: number[];
  confidence?: number;
  processingTime?: number;
  error?: string;
  message?: string;
  engine?: TechnologyEngine;
  engineStatus?: 'initializing' | 'ready' | 'error' | 'downloading';
}

export interface DetectedNumber {
  value: number;
  transcript: string;
  timestamp: number;
  confidence: number;
  engine?: TechnologyEngine;
}

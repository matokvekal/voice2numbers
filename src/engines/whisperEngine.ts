import type { Language, TranscriptResult } from '../types';
import type { SpeechEngine } from './speechEngine';

export class WhisperEngine implements SpeechEngine {
  private status = 'Not Initialized';
  private transcriptCallback: ((result: TranscriptResult) => void) | null = null;

  async initialize(): Promise<void> {
    this.status = 'Downloading Whisper Tiny model...';
    // Placeholder: Whisper model download would happen here
    // Would need to fetch the model from CDN or local storage
    this.status = 'Ready (Placeholder)';
  }

  async start(): Promise<void> {
    this.status = 'Would start Whisper listening';
  }

  async stop(): Promise<void> {
    this.status = 'Stopped';
  }

  async destroy(): Promise<void> {
    this.status = 'Destroyed';
  }

  setLanguage(_language: Language): void {
    // Whisper model language support
  }

  onTranscript(callback: (result: TranscriptResult) => void): void {
    // Store callback for future implementation
    this.transcriptCallback = callback;
    // Ensure TypeScript knows this callback might be used later
    void this.transcriptCallback;
  }

  getStatus(): string {
    return this.status;
  }
}

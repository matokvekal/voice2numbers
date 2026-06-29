import type { Language, TranscriptResult } from '../types';
import type { SpeechEngine } from './speechEngine';

export class MoonshineEngine implements SpeechEngine {
  private status = 'Not Initialized';
  private transcriptCallback: ((result: TranscriptResult) => void) | null = null;

  async initialize(): Promise<void> {
    this.status = 'Initializing Moonshine...';
    // Placeholder: Moonshine model loading would happen here
    // For now, return a status message
    this.status = 'Ready (Placeholder)';
  }

  async start(): Promise<void> {
    this.status = 'Would start Moonshine listening';
  }

  async stop(): Promise<void> {
    this.status = 'Stopped';
  }

  async destroy(): Promise<void> {
    this.status = 'Destroyed';
  }

  setLanguage(_language: Language): void {
    // Moonshine setup would change language here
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

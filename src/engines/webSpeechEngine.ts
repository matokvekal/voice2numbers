import { extractNumbers } from '../parser/numberParser';
import type { Language, TranscriptResult } from '../types';
import type { SpeechEngine } from './speechEngine';

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export class WebSpeechEngine implements SpeechEngine {
  private recognition: any = null;
  private isListening = false;
  private language: Language = 'en';
  private transcriptCallback?: (result: TranscriptResult) => void;
  private interimTranscript = '';

  async initialize(): Promise<void> {
    try {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        throw new Error('Speech Recognition API not supported in this browser. Please use Chrome or Edge.');
      }

      this.recognition = new SpeechRecognition();

      if (!this.recognition) {
        throw new Error('Failed to create Speech Recognition instance');
      }

      this.setupRecognition();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error('Web Speech Engine Error:', message);
      throw new Error(message);
    }
  }

  private setupRecognition(): void {
    try {
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.updateLanguage();

      this.recognition.onstart = () => {
        this.isListening = true;
      };

      this.recognition.onend = () => {
        this.isListening = false;
      };

      this.recognition.onresult = (event: any) => {
        try {
          this.interimTranscript = '';

          for (let i = event.results.length - 1; i < event.results.length; i++) {
            const result = event.results[i];
            if (!result || !result[0]) continue;

            const transcript = result[0].transcript || '';
            const confidence = result[0].confidence || 0;

            if (result.isFinal) {
              const startTime = performance.now();
              const numbers = extractNumbers(transcript, this.language);
              const processingTime = performance.now() - startTime;

              if (this.transcriptCallback && transcript.trim()) {
                this.transcriptCallback({
                  transcript,
                  numbers,
                  confidence,
                  processingTime,
                  engine: 'webspeech',
                });
              }
            } else {
              this.interimTranscript += transcript;
            }
          }
        } catch (error) {
          console.error('Error processing speech result:', error);
        }
      };

      this.recognition.onerror = (event: any) => {
        const errorMessage = event?.error || 'Unknown error';
        console.error('Speech recognition error:', errorMessage);
      };

      this.recognition.onabort = () => {
        this.isListening = false;
      };
    } catch (error) {
      console.error('Setup recognition error:', error);
      throw error;
    }
  }

  private updateLanguage(): void {
    try {
      if (this.recognition) {
        this.recognition.lang = this.language === 'en' ? 'en-US' : 'he-IL';
      }
    } catch (error) {
      console.error('Error setting language:', error);
    }
  }

  async start(): Promise<void> {
    try {
      if (!this.isListening && this.recognition) {
        this.recognition.start();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to start recognition';
      console.error('Start error:', message);
      throw new Error(message);
    }
  }

  async stop(): Promise<void> {
    try {
      if (this.isListening && this.recognition) {
        this.recognition.stop();
      }
    } catch (error) {
      console.error('Stop error:', error);
    }
  }

  async destroy(): Promise<void> {
    try {
      if (this.recognition) {
        this.recognition.abort();
        this.recognition = null;
      }
    } catch (error) {
      console.error('Destroy error:', error);
    }
  }

  setLanguage(language: Language): void {
    this.language = language;
    this.updateLanguage();
  }

  onTranscript(callback: (result: TranscriptResult) => void): void {
    this.transcriptCallback = callback;
  }

  getStatus(): string {
    return this.isListening ? 'Listening' : 'Ready';
  }
}

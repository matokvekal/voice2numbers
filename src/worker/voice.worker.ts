import { WebSpeechEngine } from '../engines/webSpeechEngine';
import { MoonshineEngine } from '../engines/moonshineEngine';
import { WhisperEngine } from '../engines/whisperEngine';
import type { Language, WorkerMessage, WorkerResponse, SpeechEngine, TechnologyEngine, TranscriptResult } from '../types';

let engine: SpeechEngine | null = null;
let currentEngine: TechnologyEngine = 'webspeech';
let currentLanguage: Language = 'en';

// Message handler
self.onmessage = async (event: MessageEvent<WorkerMessage>) => {
  const { type, language, engine: newEngine } = event.data;

  try {
    console.log('[Worker] Message received:', type);

    switch (type) {
      case 'init':
        const engineToInit = newEngine || currentEngine;
        console.log('[Worker] Initializing engine:', engineToInit);
        await initializeEngine(engineToInit, language || currentLanguage);
        break;

      case 'setEngine':
        if (newEngine && newEngine !== currentEngine) {
          await initializeEngine(newEngine, currentLanguage);
        }
        break;

      case 'start':
        if (engine) {
          await engine.start();
          postResponse({
            type: 'listening',
            message: `Started listening with ${currentEngine}`,
            engine: currentEngine,
          });
        }
        break;

      case 'stop':
        if (engine) {
          await engine.stop();
          postResponse({
            type: 'stopped',
            message: 'Stopped listening',
          });
        }
        break;

      case 'setLanguage':
        if (language) {
          currentLanguage = language;
          if (engine) {
            engine.setLanguage(language);
          }
          postResponse({
            type: 'transcript',
            message: `Language changed to ${language}`,
          });
        }
        break;

      case 'clear':
        postResponse({
          type: 'transcript',
          transcript: '',
          numbers: [],
        });
        break;
    }
  } catch (error) {
    postResponse({
      type: 'error',
      error: `Worker error: ${error instanceof Error ? error.message : String(error)}`,
    });
  }
};

async function initializeEngine(
  engineType: TechnologyEngine,
  language: Language
): Promise<void> {
  // Destroy existing engine
  if (engine) {
    await engine.destroy();
  }

  currentEngine = engineType;
  currentLanguage = language;

  postResponse({
    type: 'engine-status',
    message: `Initializing ${engineType}...`,
    engine: engineType,
    engineStatus: 'initializing',
  });

  // Create new engine
  switch (engineType) {
    case 'webspeech':
      engine = new WebSpeechEngine();
      break;
    case 'moonshine':
      engine = new MoonshineEngine();
      break;
    case 'whisper':
      engine = new WhisperEngine();
      break;
    case 'google-cloud':
      postResponse({
        type: 'engine-status',
        message: 'Google Cloud Speech-to-Text coming soon',
        engine: engineType,
        engineStatus: 'error',
      });
      return;
    default:
      throw new Error(`Unknown engine: ${engineType}`);
  }

  try {
    await engine.initialize();
    engine.setLanguage(language);

    // Setup transcript callback
    engine.onTranscript((result: TranscriptResult) => {
      postResponse({
        type: 'numbers',
        transcript: result.transcript,
        numbers: result.numbers,
        confidence: result.confidence,
        processingTime: result.processingTime,
        engine: currentEngine,
      });
    });

    postResponse({
      type: 'ready',
      message: `Engine ready: ${engineType}`,
      engine: engineType,
      engineStatus: 'ready',
    });
  } catch (initError) {
    postResponse({
      type: 'engine-status',
      message: `Failed to initialize ${engineType}: ${initError instanceof Error ? initError.message : String(initError)}`,
      engine: engineType,
      engineStatus: 'error',
    });
    throw initError;
  }
}

function postResponse(response: WorkerResponse): void {
  self.postMessage(response);
}

// Initial message
postResponse({
  type: 'ready',
  message: 'Worker ready',
});

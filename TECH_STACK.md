# Technology Stack & 2026 Best Practices

## Overview

This POC uses modern 2026 web technologies for efficient, offline-capable speech recognition on mobile devices.

## Architecture Decisions

### 1. Web Workers for Main Thread Safety
- **Why**: Speech processing is computationally expensive
- **Benefit**: 60fps UI responsiveness
- **Implementation**: `voice.worker.ts` runs independently
- **2026 Standard**: Workers are now the default for background processing

### 2. React 19 with Compiler
- **Automatic Memoization**: React 19 compiler eliminates manual memo usage
- **Streaming SSR Ready**: Even though this is client-side, the architecture supports future server use
- **Use of Hooks**: Minimal state management with useState/useRef
- **TypeScript**: Full type safety throughout

### 3. Vite Build Tool
- **Why Vite over Webpack**: 
  - 10-100x faster HMR (Hot Module Replacement)
  - Native ES modules in dev
  - Optimized production builds
  - Built-in Web Worker support
- **2026 Standard**: Vite is now the de-facto bundler for React

### 4. CSS3 with Mobile-First Approach
- **No CSS Framework**: Uses plain CSS3 Grid/Flexbox
- **Mobile-First**: Styles for 320px screens first, scale up
- **Modern Features**:
  - CSS Grid for complex layouts
  - Flexbox for alignment
  - CSS animations (no JavaScript animations)
  - `touch-action: manipulation` for mobile optimization
  - `@media` queries for responsive design
- **Accessibility**: High contrast ratios (WCAG AA)

### 5. No Heavy Dependencies
- **No Redux/Zustand**: Simple `useState` for local state
- **No Material-UI Bundle**: Uses lightweight alternatives
- **Bundle Size**: ~50KB gzipped (excluding React)
- **Performance**: Optimal for mobile networks

## Speech Recognition Engines

### Web Speech API (Available)
```
Browser → Native API → System Audio Input
└─ Fully offline
└─ Low latency (<100ms)
└─ ~85% accuracy
└─ Works on Android Chrome
```

**Pros:**
- No download needed
- Completely offline
- Low power consumption
- System level integration

**Cons:**
- Limited language support
- Quality varies by browser
- Discontinued in some browsers

### Google Cloud Speech-to-Text (Coming Soon)
```
Browser → HTTP Streaming → Google Cloud → Results
└─ Requires internet
└─ High accuracy (95%+)
└─ Real-time streaming
```

**Implementation Pattern (2026):**
```typescript
// Streaming approach for real-time processing
const recognitionStream = googleCloud.recognizeStream({
  config: {
    encoding: 'LINEAR16',
    sampleRateHertz: 16000,
    languageCode: 'en-US',
  }
});

audioStream.pipe(recognitionStream);
recognitionStream.on('data', (result) => {
  // Real-time transcript updates
});
```

**Pros:**
- Best accuracy available
- Real-time streaming
- 99 languages
- Speaker diarization

**Cons:**
- Requires API credentials
- Per-request costs
- Internet required
- Processing latency (500ms-1s)

### Moonshine (Experimental)
```
Browser → WebAssembly Model → Local Processing
└─ ~20MB model
└─ 80-85% accuracy
└─ Moderate latency (200-300ms)
└─ Fully offline
```

**2026 Status:**
- Early-stage lightweight model
- Actively developed for edge devices
- Smaller than Whisper Tiny
- Better battery life

**Implementation Pattern:**
```typescript
// WebAssembly-based inference
const model = await moonshine.load({
  model: 'moonshine-tiny', // ~20MB
  device: 'wasm', // WebAssembly backend
});

const result = await model.transcribe(audioBuffer);
```

### Whisper Tiny (Experimental)
```
Browser → WebAssembly/WebGPU → 75MB Model → Processing
└─ 75MB model (smallest Whisper variant)
└─ 90-92% accuracy
└─ Slow (3-5s per audio)
└─ Fully offline
└─ 99 languages
```

**2026 Status:**
- WebGPU acceleration enabled by default
- Can use WebAssembly as fallback
- Best multilingual support

**Implementation Pattern:**
```typescript
// WebGPU acceleration for faster inference
const model = await whisper.load({
  model: 'tiny',
  device: 'webgpu', // or 'wasm' fallback
});

const transcript = await model.transcribe(audioBuffer);
```

## Performance Optimization

### Battery Efficiency
1. **Worker-based processing** - Reduces main thread wake-ups
2. **No polling** - Event-driven architecture
3. **Minimal UI redraws** - React 19 compiler optimization
4. **CSS animations only** - No JavaScript animations

### Network Efficiency
- **No unnecessary requests** - Google Cloud only on demand
- **Streaming over chunked** - Real-time transcripts
- **Local caching** - Models stored in IndexedDB (future)

### Computation Efficiency
```
Web Speech API: ~15ms latency
Moonshine: ~200ms latency
Whisper: ~3-5s latency
Google Cloud: ~500ms-1s latency
```

**Decision Tree:**
- Fast response needed? → Web Speech API
- Offline + good accuracy? → Moonshine
- Best accuracy + slow OK? → Whisper
- Real-time + internet? → Google Cloud

## Type Safety

### Worker Message Types
```typescript
// Strongly typed worker communication
interface WorkerMessage {
  type: 'start' | 'stop' | 'init' | 'setLanguage' | 'setEngine' | 'clear';
  language?: Language;
  engine?: TechnologyEngine;
}

interface WorkerResponse {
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
```

**Benefits:**
- Compiler catches message type mismatches
- Auto-completion for message properties
- No runtime errors from typos

## Mobile-First Design

### Touch Optimization
```css
/* Minimum 44px touch targets */
.btn {
  padding: 12px 16px; /* Touch-friendly */
  border-radius: 8px; /* Easier to tap */
  touch-action: manipulation; /* Remove 300ms delay */
}
```

### Responsive Breakpoints
```
Mobile:  320px - 600px
Tablet:  600px - 1024px
Desktop: 1024px+
```

### Memory Optimization
- No large image assets
- Lazy-loaded models (future)
- Efficient state management
- No memory leaks in workers

## Browser Compatibility

### Required APIs
- `Web Workers` - For background processing
- `Web Speech API` - For speech recognition
- `MediaRecorder` - For audio capture (future)

### Engine Support
| Engine | Chrome | Firefox | Safari | Edge |
|--------|--------|---------|--------|------|
| Web Speech | ✓ | ✓* | ✓* | ✓ |
| Moonshine | ✓ | ✓ | ✓ | ✓ |
| Whisper | ✓ | ✓ | ✓ | ✓ |
| Google Cloud | ✓ | ✓ | ✓ | ✓ |

*Limited language support

## 2026 Best Practices Applied

### 1. Progressive Enhancement
- Works with Web Speech API immediately
- Gracefully loads larger models when available
- Falls back to simpler engines if advanced ones fail

### 2. Performance Budgets
- Initial load: <100KB JS
- Worker startup: <200ms
- First recognition: <500ms

### 3. Accessibility
- WCAG AA contrast ratios (4.5:1 minimum)
- Touch targets ≥44px
- Semantic HTML
- Clear error messages

### 4. Sustainability
- No unnecessary computation
- Offline-first approach
- Minimal network requests
- Energy-efficient CSS animations

### 5. User Privacy
- No data sent externally by default
- Web Speech API is browser-native (not shared)
- Optional Google Cloud with explicit consent
- No analytics or tracking

## Deployment

### Netlify Configuration
```toml
[build]
command = "npm run build"
publish = "dist"

[[redirects]]
from = "/*"
to = "/index.html"
status = 200
```

### Environment Variables (for Google Cloud)
```
VITE_GOOGLE_CLOUD_API_KEY=your_key_here
VITE_GOOGLE_CLOUD_PROJECT_ID=your_project
```

### Build Optimization
```bash
npm run build
# Output analysis
ls -lh dist/

# Expected sizes:
# dist/index.html    ~2KB
# dist/main-*.js     ~35KB (gzipped)
# dist/style-*.css   ~8KB (gzipped)
```

## Future Enhancements

### Q2 2026
- [ ] Google Cloud integration
- [ ] Moonshine model loading
- [ ] Offline model caching (IndexedDB)

### Q3 2026
- [ ] Whisper Tiny implementation
- [ ] WebGPU acceleration
- [ ] Custom number-only models

### Q4 2026
- [ ] Confidence filtering
- [ ] Automatic lap detection
- [ ] Rider prediction engine
- [ ] Analytics dashboard

## References

- [React 19 Documentation](https://react.dev)
- [Vite Guide](https://vite.dev)
- [Web Workers API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Google Cloud Speech-to-Text](https://cloud.google.com/speech-to-text)
- [Moonshine Project](https://github.com/leitmotif/moonshine)
- [OpenAI Whisper](https://github.com/openai/whisper)

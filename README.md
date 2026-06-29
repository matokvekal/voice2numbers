# Race Voice Recognition POC

A React + TypeScript + Vite application for testing offline speech recognition engines for bicycle race bib number detection.

## Overview

This is a **technology evaluation POC** designed to compare different speech recognition approaches for recognizing bike race bib numbers (0-9999) from voice input in both English and Hebrew.

**Architecture: Web Worker-based** - All speech processing runs in an isolated worker thread to maintain UI responsiveness and minimize power consumption.

## Features

- **Dual Language Support**: English and Hebrew number recognition
- **Worker-Based Architecture**: Speech processing isolated from React UI thread
- **Multiple Engine Support**: Web Speech API, Moonshine (placeholder), Whisper Tiny (placeholder)
- **Number Parser**: Converts speech transcripts to structured numbers
- **Mobile-First UI**: Optimized for Android Chrome, landscape/portrait
- **Offline-Ready**: Web Speech API works without internet
- **Status Indicators**: Real-time feedback on listening state and errors
- **Detected Numbers List**: Shows all recognized numbers with transcript and confidence

## Project Structure

```
src/
├── App.tsx                    # Main application component
├── components/
│   ├── VoiceInput.tsx         # Microphone recording & speech recognition
│   ├── DetectedList.tsx       # List of recognized numbers
│   └── LanguageSelector.tsx   # Language toggle (EN/HE)
├── worker/
│   └── voice.worker.ts        # Isolated worker for speech processing
├── engines/
│   ├── speechEngine.ts        # Interface definition
│   ├── webSpeechEngine.ts     # Web Speech API implementation
│   ├── moonshineEngine.ts     # Placeholder
│   └── whisperEngine.ts       # Placeholder
├── parser/
│   └── numberParser.ts        # Converts speech to numbers (EN/HE)
└── types/
    └── index.ts               # TypeScript interfaces
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

### Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

## Usage

1. **Select Language**: Toggle between English and Hebrew
2. **Start Listening**: Tap "Start" button
3. **Speak Number**: Say a number (e.g., "one five three")
4. **Result Appears**: Recognized number shows in large display
5. **Add to List**: Number automatically added to top of detected list
6. **Continue or Clear**: Either keep listening or tap "Clear" to reset

## Architecture

### Web Worker Design

Speech processing runs in a **Worker** to maintain UI responsiveness and reduce power consumption.

```
React Component
    ↓ (postMessage)
Web Worker
    ├─ Speech Engine (Web Speech API)
    ├─ Transcript Parser
    ├─ Number Parser
    └─ Confidence Calculator
    ↓ (postMessage)
React Component (updates UI)
```

### Number Parser Examples

**English:**
- "one five three" → 153
- "five hundred twenty" → 520
- "twenty three" → 23

**Hebrew:**
- "אחד חמש שלוש" → 153
- "מאה עשרים ושלוש" → 123
- "חמש ארבע ארבע" → 544

## Browser Support

- Chrome/Edge (full support)
- Firefox (Web Speech API with limited languages)
- Safari (iOS 14.5+)
- **Recommended**: Android Chrome for best mobile experience

## Tech Stack

- React 19
- TypeScript
- Vite
- Web Workers
- Web Speech API
- CSS3 (mobile-first)

## Status Indicators

- 🟢 **Green pulse**: Actively listening
- ⚪ **Gray**: Idle/stopped
- 🔴 **Error messages**: Issues with speech recognition

## Mobile Optimization

- Touch-friendly buttons (44px minimum)
- Responsive layout (mobile, tablet, desktop)
- Landscape and portrait support
- No desktop-only UI elements
- Minimized animations for battery efficiency

## Testing

Manual testing checklist:
- [ ] English: "one five three" → 153
- [ ] English: "five hundred twenty" → 520
- [ ] Hebrew: "אחד חמש שלוש" → 153
- [ ] Clear button resets input
- [ ] Numbers add to list at top
- [ ] Mobile buttons are tappable
- [ ] Landscape mode works
- [ ] Status indicator pulses when listening

## Future Work

1. Implement Moonshine engine (offline ML model)
2. Implement Whisper Tiny engine (browser-based)
3. Bib number validation
4. Automatic lap detection
5. Confidence filtering
6. Custom number-only models
7. Analytics and accuracy tracking

## Troubleshooting

**"Speech Recognition not supported"**
- Use Chrome/Edge, or check browser compatibility
- Check microphone permissions in browser settings

**Numbers not detected**
- Speak clearly at normal pace
- Say simple phrases like "one two three"
- Check microphone is working

**Language not switching**
- Reload the page
- Check browser console for errors

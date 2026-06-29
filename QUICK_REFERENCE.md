# Quick Reference Card

## Commands

```bash
npm run dev      # Start dev server (HMR enabled)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run linter (Oxlint)
```

## File Locations

| What | Where |
|------|-------|
| Main App | `src/App.tsx` |
| Tech Selector | `src/components/TechnologySelector.tsx` |
| Speech Engine | `src/worker/voice.worker.ts` |
| Number Parser | `src/parser/numberParser.ts` |
| Types | `src/types/index.ts` |
| Styles | `src/App.css` + component CSS files |

## Key Components

### TechnologySelector
Shows 4 speech engines with details, status, and specs.

```jsx
<TechnologySelector
  value={technology}
  onChange={setTechnology}
  language={language}
/>
```

### VoiceInput
Records voice and sends to worker.

```jsx
<VoiceInput
  technology={technology}
  language={language}
  onNumberDetected={handleNumberDetected}
/>
```

### DetectedList
Shows recognized numbers.

```jsx
<DetectedList
  items={detectedNumbers}
  onRemove={handleRemove}
  onClearAll={handleClearAll}
/>
```

## Worker Communication

### Send to Worker
```typescript
worker.postMessage({
  type: 'init' | 'start' | 'stop' | 'setLanguage' | 'setEngine' | 'clear',
  language?: 'en' | 'he',
  engine?: 'webspeech' | 'moonshine' | 'whisper' | 'google-cloud'
});
```

### Receive from Worker
```typescript
worker.onmessage = (event) => {
  const { 
    type, 
    transcript, 
    numbers, 
    confidence, 
    message, 
    engineStatus 
  } = event.data;
};
```

## Engines

| Engine | Status | Latency | Accuracy | Offline |
|--------|--------|---------|----------|---------|
| Web Speech API | ✅ Ready | <100ms | 85-90% | ✅ |
| Moonshine | ⚗️ Experimental | 200-300ms | 80-85% | ✅ |
| Whisper Tiny | ⚗️ Experimental | 3-5s | 90-92% | ✅ |
| Google Cloud | ⏳ Coming | 500-1000ms | 95%+ | ✗ |

## Language Support

- **English**: Full support (words + compound numbers)
- **Hebrew**: Placeholder (future implementation)

Example parsing:
```typescript
// English
parseNumber('one five three', 'en')   // 153
parseNumber('five hundred twenty', 'en') // 520

// Hebrew (future)
parseNumber('אחד חמש שלוש', 'he')     // 153
```

## 2026 Best Practices Used

✅ **Web Workers** for background processing  
✅ **React 19** with automatic optimization  
✅ **Vite** for fast HMR  
✅ **TypeScript** for type safety  
✅ **Mobile-first** CSS  
✅ **No heavy frameworks** (just React)  
✅ **Progressive enhancement** (offline-first)  
✅ **Accessibility** (WCAG AA)  
✅ **Performance budgets** (<100KB JS)  
✅ **Privacy-first** (no tracking)  

## Debugging

### Browser Console
```javascript
// Check worker status
worker.postMessage({ type: 'init', language: 'en' });

// Listen to worker
worker.onmessage = (e) => console.log('Worker:', e.data);
```

### Dev Tools
- DevTools → Sources → see worker script
- DevTools → Console → check for errors
- DevTools → Network → see API calls (if added)

## Deploy to Netlify

```bash
npm run build
netlify deploy --prod --dir=dist
```

Or push to GitHub and connect in Netlify dashboard.

## Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| Initial Load | <2s | ✅ ~1.5s |
| First Speech | <500ms | ✅ |
| JS Bundle | <100KB gzip | ✅ 63KB |
| CSS Bundle | <20KB gzip | ✅ 2.35KB |
| Worker Size | <10KB | ✅ 4.94KB |
| 60fps UI | Always | ✅ Worker keeps UI free |

## Testing

```bash
# Unit tests (when added)
npm run test

# Type checking
npm run type-check

# Linting
npm run lint

# Build check
npm run build
```

## Adding a New Engine

1. Create `src/engines/newEngine.ts`
2. Implement `SpeechEngine` interface
3. Add to worker's switch statement
4. Add to `TechnologyType` union
5. Add details to `TechnologySelector.tsx`

## Environment Variables (for future)

```
VITE_GOOGLE_CLOUD_API_KEY=xxx
VITE_GOOGLE_CLOUD_PROJECT_ID=xxx
```

## CSS Breakpoints

```css
/* Mobile first */
@media (max-width: 600px)  { /* small */ }
@media (max-width: 768px)  { /* tablet */ }
@media (max-width: 1024px) { /* large */ }
@media (min-width: 1024px) { /* desktop */ }
```

## TypeScript Interfaces

```typescript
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

interface DetectedNumber {
  value: number;
  transcript: string;
  timestamp: number;
  confidence: number;
  engine?: TechnologyEngine;
}
```

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Worker not loading | Check `src/worker/voice.worker.ts` exists |
| Speech not working | Use Chrome/Edge, check microphone |
| Type errors | Run `npm run build` to see all issues |
| HMR not working | Restart `npm run dev` |
| Large bundle | Check for console.log statements |
| Slow on mobile | Reduce animations, check speech engine |

## Next Steps

1. ✅ Test on mobile device (Android Chrome)
2. ⏳ Implement Moonshine model loading
3. ⏳ Add Google Cloud integration
4. ⏳ Enhance Hebrew parser
5. ⏳ Add performance metrics
6. ⏳ Deploy to Netlify

## Documentation Files

- **README.md** - Feature overview & usage
- **TECH_STACK.md** - Architecture & 2026 best practices
- **DEPLOYMENT.md** - Netlify deployment guide
- **SETUP_GUIDE.md** - Complete setup instructions
- **QUICK_REFERENCE.md** - This file

## Links

- 📱 Local: `http://localhost:5173`
- 🌐 Production: `https://your-site.netlify.app`
- 🔧 GitHub: Your repo URL
- 📊 Netlify: `netlify.com`

---

**Built with React 19 + TypeScript + Vite | 2026**

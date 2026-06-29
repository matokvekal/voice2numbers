# Voice2Numbers

**Voice Recognition App** - Convert spoken numbers to digits in real-time.  
Supports English & Hebrew with optional validation rules.

🔗 **GitHub:** https://github.com/matokvekal/voice2numbers

---

## ✨ Features

- 🎤 Real-time voice detection (green indicator)
- 🔢 Automatic number recognition (0-9999)
- ✓ Custom validation rules (range, whitelist)
- 🌐 English & Hebrew support
- 📱 Mobile-first responsive design
- 🔍 Debug panel for troubleshooting
- 💨 Lightweight & fast (~65KB gzipped)
- 🌍 Fully offline (no API keys required)

---

## 🚀 Quick Start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # Production build
npm run preview      # Preview production
```

---

## 📖 How to Use

1. **Select language** (English / עברית)
2. **Optional: Set validation** (Check boxes for rules)
   - Just numbers
   - Range 0-9999
   - In custom list (add specific numbers)
3. **Tap "Start"** and speak a number
4. **Number appears** → Added to list (if passes validation)
5. **Tap "Stop"** to end

**Example:** Say "one five three" → Shows `153` → Added to list

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite |
| Speech | Web Speech API (offline) |
| Styling | CSS3 (mobile-first) |
| Bundle | ~65KB gzipped |

---

## 📁 Project Structure

```
src/
├── App.tsx                   # Main app + validation logic
├── components/
│   ├── VoiceInput.tsx        # Speech recognition
│   ├── ValidationPanel.tsx   # Validation rules
│   ├── DetectedList.tsx      # Results list
│   ├── LanguageSelector.tsx  # EN/HE toggle
│   ├── VoiceIndicator.tsx    # Audio level monitor
│   └── DiagnosticsPanel.tsx  # Browser check
├── parser/numberParser.ts    # Text → Number conversion
├── engines/                  # Speech engine abstractions
├── types/index.ts           # TypeScript interfaces
└── worker/voice.worker.ts   # Future background processing
```

---

## 🎯 Number Parser Examples

**English:**
- "one five three" → `153`
- "five hundred twenty" → `520`
- "twenty three" → `23`

**Hebrew:**
- "אחד חמש שלוש" → `153`
- "מאה עשרים ושלוש" → `123`

---

## ✓ Validation Rules

**No validation (default):**
- All numbers accepted

**Multiple validation:**
- ✓ "Just numbers" - Validates parsed numbers only
- ✓ "Range 0-9999" - Accepts only numbers in range
- ✓ "In custom list" - Add specific whitelisted numbers

All checked rules must pass for a number to be accepted.

---

## 🌐 Browser Support

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Best support |
| Edge | ✅ Full | Chromium-based |
| Firefox | ✅ Good | Web Speech API |
| Safari | ✅ Good | iOS 14.5+ |

**Recommended:** Android Chrome for best mobile experience

---

## 📱 Mobile

- Touch-friendly buttons (44px minimum)
- Landscape & portrait support
- Responsive layout (mobile → desktop)
- Battery-efficient animations

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| Speech not recognized | Use Chrome/Edge, check microphone permissions |
| Numbers not detected | Speak clearly, say "one two three" format |
| Language not switching | Reload page, check console |
| Browser not supported | Tap ⚙️ Settings to see system check |

---

## 🚀 Deployment

### Netlify (Easy)
```bash
npm run build
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
npm run build
# Push dist/ to gh-pages branch
```

---

## 🔮 Future Enhancements

- Moonshine ML engine (lightweight offline model)
- Whisper Tiny (multi-language offline)
- Bib number validation
- Automatic lap detection
- Analytics dashboard

---

## 📊 Performance

- Initial load: <2 seconds
- Number detection: <200ms
- Bundle size: ~65KB gzipped
- Memory: <50MB

---

**Built with React 19 + TypeScript + Vite**  
*Modern, Fast, Mobile-First*

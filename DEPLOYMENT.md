# Deployment Guide

## Quick Start - Local Development

```bash
# Install dependencies
npm install

# Start dev server with HMR
npm run dev

# Open in browser
# http://localhost:5173
```

## Production Build

```bash
# Build optimized bundle
npm run build

# Preview production build
npm run preview

# Build output
# dist/
#   ├── index.html
#   ├── main-[hash].js
#   ├── main-[hash].css
#   └── assets/
```

### Bundle Analysis
```bash
npm run build
ls -lh dist/

# Expected sizes (gzipped):
# main-*.js:  ~35KB
# main-*.css: ~8KB
# Total:      ~45KB
```

## Deploy to Netlify

### Option 1: Git Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select GitHub repository
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Click "Deploy site"

3. **Custom domain** (optional)
   - Domain settings → Add custom domain
   - Update DNS records
   - Enable automatic HTTPS (free with Netlify)

### Option 2: CLI Deploy

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Build the project
npm run build

# Deploy to production
netlify deploy --prod --dir=dist

# URL will be provided
# https://your-site.netlify.app
```

### Option 3: Direct Upload

```bash
# Build
npm run build

# Zip the dist folder
zip -r dist.zip dist/

# Upload to Netlify via drag-and-drop
# https://app.netlify.com/drop
```

## Environment Configuration

### Netlify Environment Variables

For Google Cloud Speech-to-Text integration (future):

```bash
# Go to: Site settings → Build & deploy → Environment

# Set variables:
VITE_GOOGLE_CLOUD_API_KEY=your_api_key
VITE_GOOGLE_CLOUD_PROJECT_ID=your_project_id
```

### Build Environment

```bash
# .env.production
VITE_API_BASE_URL=https://api.example.com
VITE_FEATURE_GOOGLE_CLOUD=true
```

## Monitoring

### Performance

Check build performance:
```bash
npm run build
# Look for warnings about large chunks
```

### Real User Monitoring (optional)

Add to `src/main.tsx`:
```typescript
if (import.meta.env.PROD) {
  // Send pageview to analytics
  // Example: Google Analytics
}
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Worker Not Loading
- Check that `voice.worker.ts` exists in `src/worker/`
- Vite should automatically handle worker bundling
- Check browser console for 404 errors

### Speech Recognition Not Working
- Test in Chrome/Edge (best support)
- Check microphone permissions
- Check browser console for errors
- Test in private/incognito mode

### CORS Issues (for Google Cloud)
- Enable CORS in Google Cloud Console
- Add authorized origins:
  ```
  https://your-site.netlify.app
  https://www.your-site.netlify.app
  http://localhost:5173
  ```

## Performance Optimization

### Already Included
- ✓ Code splitting via Vite
- ✓ CSS minification
- ✓ JavaScript minification & tree-shaking
- ✓ Worker bundling
- ✓ Source maps for debugging

### Optional Future Optimizations
- [ ] Preload worker script
- [ ] Cache models in IndexedDB
- [ ] Lazy-load Google Cloud client
- [ ] Service Worker for offline support
- [ ] Resource hints (preconnect, prefetch)

## Security

### Content Security Policy

Add to `netlify.toml`:
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'"
```

### HTTPS
- ✓ Automatic on Netlify
- ✓ Free SSL certificate
- ✓ Automatic renewal

### Dependencies
```bash
# Check for vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

## Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Netlify

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: netlify/actions/cli@master
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
        with:
          args: deploy --prod --dir=dist
```

## Rollback

### Netlify Dashboard
1. Go to "Deploys"
2. Find previous deployment
3. Click "Restore"

### Via CLI
```bash
netlify deploy --prod --dir=dist
# Check deployment ID
netlify status
# Restore specific deployment
netlify api --httpMethod GET /sites/{siteId}/deploys
```

## Monitoring & Analytics

### Built-in Netlify Analytics
- Go to Analytics tab
- View traffic, performance, errors

### Custom Analytics (optional)
```typescript
// src/main.tsx
if (import.meta.env.PROD) {
  // Send events to your analytics
  window.addEventListener('load', () => {
    console.log('Page loaded');
  });
}
```

## Updating the App

### Deploy a new version
```bash
# Make changes
npm run build
netlify deploy --prod --dir=dist

# Or push to GitHub (if using git integration)
git add .
git commit -m "Update: add new feature"
git push origin main
```

### Scheduled deployments (optional)
```bash
# Use Netlify schedule builds
# In Netlify dashboard: Build & deploy → Builds → Schedule build
# Runs at specified time daily/weekly
```

## Support

### Common Issues
- **Worker errors**: Check console, reload page
- **Microphone denied**: Check browser permissions
- **Slow recognition**: May be network latency or slow device
- **Language not working**: Switch to English and back

### Debugging
```bash
# View deployment logs
netlify logs

# Check build output
netlify status

# Local preview
npm run preview
```

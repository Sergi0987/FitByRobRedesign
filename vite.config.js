import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `npm run build` uses base '/' (a domain root, e.g. Netlify).
// The GitHub Pages preview is served from /FitByRobRedesign/, so it uses
// `npm run build:ghpages` (--mode ghpages) to opt into that base path.
// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'ghpages' ? '/FitByRobRedesign/' : '/',
}))

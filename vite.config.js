import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// "npm run build" makes the normal site in dist/.
// "npm run build:single" packs everything into one HTML file for quick previews.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), mode === 'single' && viteSingleFile()],
  build: { outDir: mode === 'single' ? 'dist-single' : 'dist' },
}));

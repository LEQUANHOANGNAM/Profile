import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use relative base './' so the built bundle works seamlessly on both
// https://<user>.github.io/ and https://<user>.github.io/<repo>/
export default defineConfig({
  plugins: [react()],
  base: './',
});

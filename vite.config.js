import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        // Keep the 3D libraries in their own chunk so the page text loads first.
        manualChunks: {
          three: ['three', '@react-three/fiber'],
        },
      },
    },
  },
});

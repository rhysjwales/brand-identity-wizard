import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    define: {
      // The app reads process.env.API_KEY. The value comes from GEMINI_API_KEY
      // in .env.local. Note that anything defined here is bundled into the
      // browser build, so use a restricted key for local demos and proxy API
      // calls server-side in production.
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY || ''),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  };
});

// VITE CONFIG
// Settings for Vite, the tool that runs the Vue app with "npm run serve".

import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()], // lets Vite understand .vue files
  server: {
    port: 8080, // the app opens at http://localhost:8080
  },
});
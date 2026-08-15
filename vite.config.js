import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configuração do Vite com suporte ao React
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
});

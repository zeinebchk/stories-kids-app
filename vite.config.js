import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server:{
    proxy:{'/transcribe': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
      '/audio': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
  }}
})

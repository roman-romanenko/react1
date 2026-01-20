import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    server: {
        host: true,
        port: 5173,
        strictPort: true,
        origin: 'https://hedwig-unfrosty-cedric.ngrok-free.dev'
    }
})

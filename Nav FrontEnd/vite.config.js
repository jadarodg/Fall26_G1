import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Run the Express API in ../school-map-backend (npm start) to use live data.
    proxy: { '/api': 'http://localhost:3000' },
  },
})

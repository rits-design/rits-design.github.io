import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: ['index.html', 'local/digital_scholarship.html', 'local/digital_scholarship_v2.html', 'local/digital_scholarship_v3.html'],
    },
  },
  base: '/',
})

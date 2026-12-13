import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps asset paths relative so the production build works both on
// Vercel (served from root) and when previewed from a subpath.
export default defineConfig({
  plugins: [react()],
  base: './',
})

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/vietnam-travel-planner/',
  plugins: [react(), tailwindcss()],
})
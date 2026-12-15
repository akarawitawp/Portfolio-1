import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' ทำให้ใช้ได้ทั้ง username.github.io และ username.github.io/ชื่อ-repo/
export default defineConfig({
  plugins: [react()],
  base: './',
})

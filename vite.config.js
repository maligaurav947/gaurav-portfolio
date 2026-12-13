import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { headers } from './scripts/policy.mjs'

export default defineConfig({
  base: './',
  appType: 'mpa',
  preview: { headers },
  plugins: [react()],
})

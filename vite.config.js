import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// app.senakaya.tr kök dizinine yüklenecekse base '/' kalabilir.
// Alt klasöre yüklenecekse örn. base: '/portfolio/' yapın.
export default defineConfig({
  base: '/',
  plugins: [vue()],
})

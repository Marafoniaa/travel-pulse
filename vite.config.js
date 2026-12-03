import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/travel-pulse/' // ВАЖНО: здесь должно быть точное имя вашего репозитория на GitHub
})

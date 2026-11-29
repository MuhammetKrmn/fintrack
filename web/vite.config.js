import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,       // Keycloak redirect URI ve CORS ayarlarıyla aynı port (7.2, 7.8)
    strictPort: true, // 3000 doluysa başka porta kaymak yerine hata ver
  },
})
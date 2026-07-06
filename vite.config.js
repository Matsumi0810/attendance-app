import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        enabled: true
      },
      includeAssets: ['apple-touch-icon.png'],
      manifest: {
        name: '勤怠管理',
        short_name: '勤怠管理',
        description: '出勤・退勤の打刻と残業時間・給与目安を記録する個人用勤怠管理アプリ',
        start_url: '/',
        display: 'standalone',
        background_color: '#ECE4D3',
        theme_color: '#6E8C86',
        lang: 'ja',
        icons: [
          {
            src: 'icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg}']
      }
    })
  ],
  server: {
    port: 5173
  }
})

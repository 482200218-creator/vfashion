import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      // Archivos estáticos a incluir
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      // Opciones para desarrollo (permite ver el icono de instalar en localhost)
      devOptions: {
        enabled: true
      },
      // Configuración del Manifiesto (Cómo se ve la app al instalarse)
      manifest: {
        name: 'VFASHION Boutique',
        short_name: 'VFASHION',
        description: 'Moda exclusiva y estilo.',
        theme_color: '#002366', // Tu color Azul Real
        background_color: '#ffffff',
        display: 'standalone', // Elimina la barra de URL del navegador
        orientation: 'portrait', // Fuerza modo vertical en móviles
        start_url: '/',
        icons: [
          {
            src: 'pwa-192x192.png', // Icono pequeño
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png', // Icono grande (carga/splash)
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable' // Importante para Android
          }
        ]
      }
    })
  ],
})

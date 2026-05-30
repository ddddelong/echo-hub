import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// element-plus按需引入
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

import { cloudflare } from "@cloudflare/vite-plugin";

// 核心依赖库
const vendor = ['vue', 'pinia', 'vue-router', 'axios']
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), // element-plus按需引入
  AutoImport({
    resolvers: [ElementPlusResolver()],
  }), Components({
    resolvers: [ElementPlusResolver()],
  }), cloudflare()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('prism')) {
            return 'prism'
          }
          if (id.includes('element-plus')) {
            return 'element-plus'
          }
          if (id.includes('markdown-it')) {
            return 'markdown-it'
          }
          if (id.includes('marked')) {
            return 'marked'
          }
          for (let i = 0; i < vendor.length; i++) {
            if (id.includes(vendor[i])) {
              return 'vendor'
            }
          }
        },
      },
    },
  },
})
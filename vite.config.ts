import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repositoryBase = '/ArabicMastery/'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'rewrite-legacy-repository-asset-paths',
      enforce: 'pre',
      transform(code, id) {
        if (id.includes('/src/')) {
          return code.replaceAll('/SarfMastery/', repositoryBase)
        }
        return null
      },
    },
  ],
  base: repositoryBase,
})

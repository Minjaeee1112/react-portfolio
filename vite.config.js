import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'



// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/react-portfolio/",
  build: {
    outDir: "docs",                 // ← 빌드 결과를 docs 폴더로 생성
  },
})




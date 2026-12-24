import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { target: 'es2017', outDir: 'build/frontend', cssCodeSplit: false, assetsInlineLimit: Infinity, rollupOptions: { output: { inlineDynamicImports: true } } }
});

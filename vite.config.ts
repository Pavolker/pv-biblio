import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [
    react({
      jsxRuntime: 'automatic',
    })
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
    },
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    emptyOutDir: true,
    // Desabilitar code splitting completamente
    cssCodeSplit: false,
    minify: 'esbuild',
    rollupOptions: {
      // Configuração mais agressiva para evitar chunks
      treeshake: {
        moduleSideEffects: 'no-external',
      },
      output: {
        // CRÍTICO: Forçar tudo em um único arquivo
        inlineDynamicImports: true,
        // Formato que evita code splitting
        format: 'es',
        // Um único arquivo de entrada
        entryFileNames: 'assets/index-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
        // Garantir que não haja chunks
        manualChunks: undefined,
        // Compactar output
        compact: true,
      },
      // Prevenir criação de chunks automáticos
      preserveEntrySignatures: 'strict',
    },
    // Forçar relatório de tamanho de chunk alto para não dividir
    chunkSizeWarningLimit: 10000,
  },
});

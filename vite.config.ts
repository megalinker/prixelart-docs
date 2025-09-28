import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import environment from 'vite-plugin-environment';

export default defineConfig(({ mode }) => {
  process.env = { ...process.env, ...loadEnv(mode, process.cwd(), '') };

  return {
    root: 'src',
    build: { outDir: '../dist', emptyOutDir: true },
    optimizeDeps: {
      esbuildOptions: { define: { global: 'globalThis' } },
    },
    server: {
      proxy: {
        '/api': { target: 'http://127.0.0.1:4943', changeOrigin: true },
      },
    },
    plugins: [
      react(),
      environment('all', { prefix: 'CANISTER_' }),
      environment('all', { prefix: 'DFX_' }),
    ],
    cacheDir: '../node_modules/.vite',
  };
});
import { defineConfig, mergeConfig } from 'vite';
import baseConfig from './vite.config';

export default defineConfig(async (env) => {
  const base = typeof baseConfig === 'function' ? await baseConfig(env) : baseConfig;
  return mergeConfig(base, {
    base: './',
    build: {
      outDir: 'dist-crazygames',
      emptyOutDir: true,
      rollupOptions: {
        input: 'crazygames.html',
      },
    },
  });
});

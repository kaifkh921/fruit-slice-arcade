import { defineConfig, mergeConfig } from 'vite';
import baseConfig from './vite.config';

export default mergeConfig(
  baseConfig,
  defineConfig({
    base: './',
    build: {
      outDir: 'dist-crazygames',
      emptyOutDir: true,
      rollupOptions: {
        input: 'crazygames.html',
      },
    },
  })
);

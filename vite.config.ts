import { defineConfig, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { cssResolvePlugin } from './vite.plugin';

export default defineConfig(({ mode }) => {
  const appConfig: Partial<UserConfig> = {
    build: {
      outDir: 'dist/app'
    }
  };

  const widgetConfig: Partial<UserConfig> = {
    build: {
      lib: {
        entry: './src/widget.tsx',
        name: 'MyWidget',
        fileName: 'widget',
        cssFileName: 'index',
        formats: ['iife']
      },
      outDir: 'dist/widget',
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
  };

  return {
    plugins: [react(), cssResolvePlugin(mode)],
    ...(mode === 'widget' ? widgetConfig : appConfig)
  };
});

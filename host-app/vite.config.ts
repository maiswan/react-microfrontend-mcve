import { defineConfig } from 'vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    federation({
      name: 'host_app',
      remotes: {
        remoteApp: {
          name: 'remote_app',
          type: 'module',
          entry: 'http://localhost:5001/remoteEntry.js',
        }
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: '^19.2.7'
        },
        'react-dom': {
          singleton: true,
          requiredVersion: '^19.2.7'
        }
      }
    })
  ],
  build: {
    modulePreload: false,
    target: 'esnext',
    minify: false,
    cssCodeSplit: false
  },
})

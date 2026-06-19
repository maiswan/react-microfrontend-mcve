import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite';
import babel from '@rolldown/plugin-babel';
import { federation } from '@module-federation/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    federation({
      name: 'remote_app',
      filename: 'remoteEntry.js',
      exposes: {
        './Button': './src/components/Button',
        './Div': './src/components/Div'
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
    cssCodeSplit: true
  },
  preview: {
    port: 5001,
    strictPort: true,
    cors: true
  }
})

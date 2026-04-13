import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import electron from 'vite-plugin-electron'
import renderer from 'vite-plugin-electron-renderer'
import { spawn } from 'child_process'

let electronProcess = null

export default defineConfig({
  plugins: [
    vue(),
    electron([
      {
        entry: 'electron/main.mjs',
        onstart(options) {
          if (options.startup) {
            // 启动 Electron 进程
            if (electronProcess) {
              electronProcess.kill()
            }
            electronProcess = spawn('npx', ['electron', 'dist-electron/main.mjs'], {
              stdio: 'inherit',
              shell: true,
              env: {
                ...process.env,
                VITE_DEV_SERVER_URL: 'http://localhost:5173/'
              }
            })
          } else {
            options.reload()
          }
        },
        vite: {
          build: {
            sourcemap: true,
            minify: false,
            outDir: 'dist-electron',
            lib: {
              entry: 'electron/main.mjs',
              formats: ['es'],
              fileName: () => 'main.mjs'
            },
            rollupOptions: {
              external: ['electron']
            }
          }
        }
      },
      {
        entry: 'electron/preload.mjs',
        onstart(options) {
          options.reload()
        },
        vite: {
          build: {
            sourcemap: true,
            minify: false,
            outDir: 'dist-electron',
            lib: {
              entry: 'electron/preload.mjs',
              formats: ['cjs'],
              fileName: () => 'preload.js'
            },
            rollupOptions: {
              external: ['electron']
            }
          }
        }
      }
    ]),
    renderer()
  ],
  build: {
    outDir: 'dist'
  }
})

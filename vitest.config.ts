import { defineConfig, mergeConfig } from 'vitest/config'
import vite from './vite.config.ts'
export default defineConfig(env => mergeConfig(vite(env), defineConfig({
  test: { environment: 'jsdom', setupFiles: ['./tests/setup.js'], include: ['tests/**/*.test.{js,jsx}'], restoreMocks: true },
})))

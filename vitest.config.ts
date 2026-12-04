import { defineConfig, mergeConfig } from 'vitest/config'
import vite from './vite.config.ts'
export default mergeConfig(vite, defineConfig({
  test: { environment: 'jsdom', setupFiles: ['./tests/setup.js'], include: ['tests/**/*.test.{js,jsx}'], restoreMocks: true },
}))

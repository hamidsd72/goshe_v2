import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import $ from 'jquery'
Object.assign(window, {$, jQuery:$})
globalThis.IS_REACT_ACT_ENVIRONMENT = true
vi.mock('axios', () => ({default: {
  get:vi.fn(), post:vi.fn(), patch:vi.fn(), delete:vi.fn(), put:vi.fn(),
  defaults:{headers:{common:{}}}, interceptors:{request:{use:vi.fn()},response:{use:vi.fn()}},
}}))
afterEach(() => { cleanup(); localStorage.clear(); sessionStorage.clear() })

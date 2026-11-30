import { defineConfig } from 'vitest/config'
export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/security-review-r4/**/*.test.ts'],
    restoreMocks: true,
  },
})

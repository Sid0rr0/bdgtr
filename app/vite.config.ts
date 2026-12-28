import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
    // crapper reads coverage/lcov.info.
    coverage: { include: ["src/**/*.ts"], reporter: ["lcovonly"] }
  }
})

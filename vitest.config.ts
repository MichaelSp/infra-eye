import { svelte } from "@sveltejs/vite-plugin-svelte"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [tailwindcss(), svelte({ compilerOptions: { hmr: !process.env.VITEST } })],
  resolve: {
    alias: {
      $lib: path.resolve("./src/lib"),
      "$app/environment": path.resolve("./src/tests/mocks/app-environment.ts")
    },
    // Ensure Vitest resolves browser entry points (e.g., svelte/index.js with mount)
    conditions: ["browser"]
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/tests/setup.ts"],
    include: ["src/**/*.{test,spec}.{js,ts}"]
  }
})

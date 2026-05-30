// / <reference types="vitest" />
// import { defineConfig } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true, // ! allows to write describe, it, expect without import ???
    setupFiles: "./src/test/setupTests.ts",
  },
});

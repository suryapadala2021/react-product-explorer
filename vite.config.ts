import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/react-product-explorer/",
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
})
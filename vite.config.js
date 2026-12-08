import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

// Build metadata for the /status page. Falls back quietly outside a git checkout.
const safe = (fn, fallback) => {
  try {
    return fn();
  } catch {
    return fallback;
  }
};
const BUILD_INFO = {
  version: safe(() => readFileSync(new URL("./VERSION", import.meta.url), "utf8").trim(), "dev"),
  commit: safe(() => execSync("git rev-parse --short HEAD", { stdio: ["ignore", "pipe", "ignore"] }).toString().trim(), null),
  time: new Date().toISOString(),
};

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_INFO__: JSON.stringify(BUILD_INFO),
  },
  server: {
    port: 3000,
    open: false,
  },
  build: {
    // Keep CRA's output folder so the gh-pages deploy and CI steps stay unchanged.
    outDir: "build",
    sourcemap: false,
    target: "es2022",
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
    css: false,
  },
});

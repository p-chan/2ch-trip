import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "./browser.mjs",
  format: "iife",
  platform: "browser",
  deps: { alwaysBundle: [/.*/] },
});

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { viteSingleFile } from "vite-plugin-singlefile";
export default defineConfig({
  base: "./",
  plugins: [vue(), viteSingleFile()],
  build: {
    outDir: "docs",
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 5000000,
  },
});

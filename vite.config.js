import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  base: "./",
  plugins: [
    vue(),
    {
      name: "local-html",
      apply: "build",
      // file:// からも読み込めるように、公開用の IIFE は通常のスクリプトとして実行します。
      transformIndexHtml(html) {
        return html
          .replace('<script type="module"', "<script defer")
          .replaceAll(" crossorigin ", " ");
      },
    },
  ],
  json: { stringify: false },
  build: {
    outDir: "docs",
    emptyOutDir: true,
    assetsInlineLimit: 0,
    cssCodeSplit: false,
    modulePreload: false,
    minify: false,
    rollupOptions: {
      output: {
        format: "iife",
        inlineDynamicImports: true,
        entryFileNames: "assets/app.js",
        assetFileNames: "assets/[name][extname]",
      },
    },
  },
});

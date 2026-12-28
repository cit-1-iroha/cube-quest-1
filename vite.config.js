import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  base: "./",
  publicDir: false,
  resolve: {
    alias: [{ find: /^\/images\//, replacement: "/docs/images/" }],
  },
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
    // docs/images は開発時と公開時に共用する画像の保存先です。
    emptyOutDir: false,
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

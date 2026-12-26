// 画像は Vite が読み込み、公開時に HTML に埋め込む。
const files = import.meta.glob("./assets/*.{webp,png,jpg}", {
  eager: true,
  import: "default",
});
export const images = Object.fromEntries(
  Object.entries(files).map(([key, src]) => [
    key.split("/").pop().split(".")[0],
    src,
  ]),
);

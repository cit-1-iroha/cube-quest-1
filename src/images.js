import target from "./assets/target.webp";
import projectile from "./assets/projectile.webp";
import spawn from "./assets/spawn.webp";
import fire from "./assets/fire.webp";
import arena from "./assets/arena.webp";
import play from "./assets/play.webp";
import nav from "./assets/nav.webp";
import move from "./assets/move.webp";

const illustrations = import.meta.glob("./assets/{steps,chapters}/*.webp", {
  eager: true,
  import: "default",
});

export const images = {
  target,
  projectile,
  spawn,
  fire,
  arena,
  play,
  nav,
  move,
  ...Object.fromEntries(
    Object.entries(illustrations).map(([path, src]) => [
      path.slice("./assets/".length, -".webp".length),
      src,
    ]),
  ),
};

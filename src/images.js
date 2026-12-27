import hero from "./assets/hero.webp";
import target from "./assets/target.webp";
import projectile from "./assets/projectile.webp";
import spawn from "./assets/spawn.webp";
import fire from "./assets/fire.webp";
import arena from "./assets/arena.webp";
import play from "./assets/play.webp";
import nav from "./assets/nav.webp";
import move from "./assets/move.webp";

const steps = import.meta.glob("./assets/steps/*.webp", {
  eager: true,
  import: "default",
});

export const images = {
  hero,
  target,
  projectile,
  spawn,
  fire,
  arena,
  play,
  nav,
  move,
  ...Object.fromEntries(
    Object.entries(steps).map(([path, src]) => [
      path.slice("./assets/".length, -".webp".length),
      src,
    ]),
  ),
};

export function parseRoute(hash, lessons) {
  if (hash === "#clear") return "clear";
  const match = /^#mission-(\d+)$/.exec(hash);
  const id = Number(match?.[1]);
  return lessons.some((s) => s.id === id) ? id : "home";
}
export const number = (n) => String(n).padStart(2, "0");

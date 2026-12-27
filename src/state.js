export function parseRoute(hash, lessons) {
  if (hash === "#clear") return lessons.length;
  const match = /^#mission-(\d+)(?:-part-\d+)?$/.exec(hash);
  const id = Number(match?.[1]);
  return lessons.some((lesson) => lesson.id === id) ? id : null;
}

export function calm(): boolean {
  return document.documentElement.classList.contains("static") || matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isStatic(): boolean {
  return document.documentElement.classList.contains("static");
}

export function watchVisibility(el: Element, cb: (visible: boolean) => void, threshold = 0.25): () => void {
  if (!("IntersectionObserver" in window)) {
    cb(true);
    return () => {};
  }
  const io = new IntersectionObserver((entries) => entries.forEach((e) => cb(e.isIntersecting)), { threshold });
  io.observe(el);
  return () => io.disconnect();
}

export function frameLoop(tick: (dt: number) => void): () => void {
  let last = 0;
  let id = requestAnimationFrame(function loop(now) {
    id = requestAnimationFrame(loop);
    const dt = Math.min(100, now - (last || now));
    last = now;
    if (!document.hidden) tick(dt);
  });
  return () => cancelAnimationFrame(id);
}

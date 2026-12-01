// Two fingers on a touchscreen zoom a view (the PDF's pages, a picture), the way a touchpad pinch does.

/** Two fingers zoom around the point between them (`zoomBy` with the ratio of the fingers' distances). Taken here,
 *  cancelled, so WebKitGTK does not run its own pinch, which scaled the whole window (the app's bars too) and left it
 *  slow; one finger is left to the view (the browser's scrolling, or its own drag). */
export function attachTouchPinch(container: HTMLElement, zoomBy: (factor: number, at: { x: number; y: number }) => void): () => void {
  let last = 0;
  const two = (e: TouchEvent) => {
    const [a, b] = [e.touches[0], e.touches[1]];
    return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), at: { x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 } };
  };
  const start = (e: TouchEvent) => {
    if (e.touches.length !== 2) return;
    e.preventDefault();
    last = two(e).d;
  };
  const move = (e: TouchEvent) => {
    if (e.touches.length !== 2 || !last) return;
    e.preventDefault();
    const { d, at } = two(e);
    if (d > 0 && Math.abs(d - last) > 1) { zoomBy(d / last, at); last = d; }
  };
  const end = (e: TouchEvent) => { if (e.touches.length < 2) last = 0; };
  const opts = { passive: false } as const;
  container.addEventListener("touchstart", start, opts);
  container.addEventListener("touchmove", move, opts);
  container.addEventListener("touchend", end);
  container.addEventListener("touchcancel", end);
  return () => {
    container.removeEventListener("touchstart", start);
    container.removeEventListener("touchmove", move);
    container.removeEventListener("touchend", end);
    container.removeEventListener("touchcancel", end);
  };
}

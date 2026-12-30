/** Swings the lamp on its cord. It stops by itself and then costs nothing. */
export function createSwing(lamp: HTMLElement) {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let angle = 0;
  let speed = 0;
  let frame = 0;
  let last = 0;

  function step(now: number) {
    // Small fixed steps, so the swing is the same on every screen.
    let left = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    for (; left > 0; left -= 0.004) {
      speed += (-7 * angle - 1.1 * speed) * 0.004;
      angle += speed * 0.004;
    }
    const moving = Math.abs(angle) + Math.abs(speed) > 0.003;
    if (!moving) angle = speed = last = 0;
    lamp.style.rotate = `${angle}rad`;
    frame = moving ? requestAnimationFrame(step) : 0;
  }

  return {
    push(force: number) {
      if (still.matches) return;
      speed += force;
      frame ||= requestAnimationFrame(step);
    },
    stop: () => cancelAnimationFrame(frame),
  };
}

import { useEffect, useRef } from "react";

const ink = ["#cdb5d4", "#b79ac9", "#9b79b6", "#79549e", "#67439b"];

function createGrains() {
  let seed = 81;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  return Array.from({ length: 2700 }, () => {
    const u = random();
    const v = random() * 2 - 1;
    const density = Math.sin(Math.PI * u) * (1 - Math.abs(v) ** 1.5);
    return {
      u,
      v,
      density,
      radius: .33 + random() ** 2 * 1.5,
      color: ink[Math.floor(random() * ink.length)],
      visible: random() < density,
    };
  }).filter((grain) => grain.visible);
}

const grains = createGrains();

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest("section");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !hero || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let request = 0;
    let visible = false;
    let time = 0;
    let previous = 0;
    const pointer = { x: 0, y: 0, target: 0, influence: 0 };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const scale = Math.min(width / 740, height / 370);
      for (const { u, v, radius, density, color } of grains) {
        if (width < 460 && radius < .55) continue;
        const x = width * (.03 + u * .94 + v * .023);
        const center = .53 - Math.sin(u * 5.6 - .7 + time) * .22 - u * .09;
        const y = height * (center + v * (.09 + Math.sin(Math.PI * u) * .18) +
          Math.sin(u * 10 + v * 2.4 + time) * .06);
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const falloff = pointer.influence * Math.exp(-(dx * dx + dy * dy) / 6500);
        ctx.globalAlpha = .25 + density * .59;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x + dx * falloff * .38, y + dy * falloff * .38, radius * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const animate = (now: number) => {
      request = 0;
      const elapsed = previous ? Math.min(now - previous, 32) : 0;
      previous = now;
      time += elapsed * .00022;
      pointer.influence += (pointer.target - pointer.influence) * Math.min(elapsed / 165, 1);
      draw();
      request = requestAnimationFrame(animate);
    };

    const sync = () => {
      if (visible && !document.hidden && !reducedMotion.matches) {
        if (!request) request = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(request);
        request = 0;
        previous = 0;
        if (reducedMotion.matches) {
          time = 0;
          pointer.influence = 0;
          draw();
        }
      }
    };

    const resize = new ResizeObserver(() => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reducedMotion.matches) return;
      const bounds = canvas.getBoundingClientRect();
      pointer.x = event.clientX - bounds.left;
      pointer.y = event.clientY - bounds.top;
      pointer.target = 1;
    };
    const leave = () => { pointer.target = 0; };

    resize.observe(canvas);
    observer.observe(canvas);
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    reducedMotion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      observer.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      reducedMotion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return <canvas ref={canvasRef} className="portfolio-wave" aria-hidden="true" />;
}

import { useEffect, useRef } from "react";

const colors = [
  getComputedStyle(document.documentElement).getPropertyValue("--neon-1"),
  getComputedStyle(document.documentElement).getPropertyValue("--neon-2"),
  getComputedStyle(document.documentElement).getPropertyValue("--neon-3"),
];

function hslVarToCss(hsl: string, alpha = 0.12) {
  return `hsl(${hsl.trim()} / ${alpha})`;
}

const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Generate particles with random positions, no velocity since no movement needed
    const orbs = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2 + Math.random() * 3,
      c: hslVarToCss(colors[Math.floor(Math.random() * colors.length)], 0.25),
    }));

    // Draw particles once (no animation)
    ctx.clearRect(0, 0, width, height);
    for (const o of orbs) {
      ctx.beginPath();
      ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
      ctx.fillStyle = o.c;
      ctx.fill();
    }

    // Handle resize to redraw static particles on new sizes
    const onResize = () => {
      width = (canvas.width = window.innerWidth);
      height = (canvas.height = window.innerHeight);
      const dpr2 = window.devicePixelRatio || 1;
      canvas.width = width * dpr2;
      canvas.height = height * dpr2;
      ctx.scale(dpr2, dpr2);

      ctx.clearRect(0, 0, width, height);
      for (const o of orbs) {
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = o.c;
        ctx.fill();
      }
    };

    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-10 opacity-70"
      aria-hidden="true"
    />
  );
};

export default Particles;

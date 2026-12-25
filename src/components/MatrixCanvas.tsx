import { useEffect, useRef } from 'react';

interface MatrixCanvasProps {
  theme: 'dark' | 'light';
}

const CHARS = 'アカサタナハマヤラワ0123456789DRLNX<>/{}[]';

export function MatrixCanvas({ theme }: MatrixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let drops: number[] = [];
    const fontSize = 15;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const cols = Math.floor(width / fontSize);
      drops = Array.from({ length: cols }, () => Math.random() * -40);
      ctx.clearRect(0, 0, width, height);
    };

    resize();
    window.addEventListener('resize', resize);

    let lastFrame = 0;
    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (now - lastFrame < 50) return;
      lastFrame = now;

      ctx.fillStyle =
        theme === 'dark'
          ? 'rgba(5, 8, 7, 0.08)'
          : 'rgba(234, 245, 239, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = theme === 'dark' ? '#00ff66' : '#007d3a';
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-20 h-full w-full ${
        theme === 'dark' ? 'opacity-[0.18]' : 'opacity-[0.10]'
      }`}
    />
  );
}

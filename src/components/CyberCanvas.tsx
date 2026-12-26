import { useEffect, useRef } from 'react';

interface CyberCanvasProps {
  particleCount?: number;
  maxDistance?: number;
  variant?: 'hero' | 'ambient' | 'cta';
  className?: string;
}

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  hue: 'pink' | 'purple' | 'pearl';
  pulseOffset: number;
}

export function CyberCanvas({
  particleCount = 54,
  maxDistance = 135,
  variant = 'ambient',
  className = '',
}: CyberCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initNodes = () => {
      const responsiveCount =
        width < 640 ? Math.max(18, Math.round(particleCount * 0.48)) : particleCount;
      nodes = Array.from({ length: responsiveCount }, (_, idx) => {
        const hue: Node['hue'] =
          idx % 7 === 0 ? 'pearl' : idx % 2 === 0 ? 'pink' : 'purple';
        const speed = variant === 'hero' ? 0.34 : variant === 'cta' ? 0.28 : 0.2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed,
          r: Math.random() * 1.9 + 0.9,
          alpha: Math.random() * 0.45 + 0.32,
          hue,
          pulseOffset: Math.random() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();

    const colorFor = (hue: Node['hue'], a: number) => {
      if (hue === 'purple') return `rgba(168, 85, 247, ${a})`;
      if (hue === 'pearl') return `rgba(243, 232, 255, ${a})`;
      return `rgba(244, 114, 182, ${a})`;
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDistance) {
            const strength = 1 - dist / maxDistance;
            const lineAlpha =
              variant === 'hero'
                ? strength * 0.25
                : variant === 'cta'
                  ? strength * 0.22
                  : strength * 0.14;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.hue === 'purple' || b.hue === 'purple'
                ? `rgba(168, 85, 247, ${lineAlpha})`
                : `rgba(244, 114, 182, ${lineAlpha})`;
            ctx.lineWidth = variant === 'hero' ? 1 : 0.85;
            ctx.stroke();

            if (!reducedMotion && (i + j) % 13 === 0 && dist > 60) {
              const t = (time * 0.00045 + (i * 0.37 + j * 0.13)) % 1;
              const px = a.x + (b.x - a.x) * t;
              const py = a.y + (b.y - a.y) * t;
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(251, 207, 232, ${strength * 0.9})`;
              ctx.fill();
            }
          }
        }

        if (pointer.active && (variant === 'hero' || variant === 'cta')) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < 155) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(244, 114, 182, ${(1 - pd / 155) * 0.3})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        const pulse = reducedMotion ? 1 : 0.8 + 0.25 * Math.sin(time * 0.002 + n.pulseOffset);
        const radius = n.r * pulse;

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(n.hue, n.alpha * 0.18);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = colorFor(n.hue, Math.min(1, n.alpha * 1.15));
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    const parent = canvas.parentElement;
    if (parent && (variant === 'hero' || variant === 'cta')) {
      parent.addEventListener('pointermove', handleMove);
      parent.addEventListener('pointerleave', handleLeave);
    }

    const ro = new ResizeObserver(resize);
    if (parent) ro.observe(parent);

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      if (parent && (variant === 'hero' || variant === 'cta')) {
        parent.removeEventListener('pointermove', handleMove);
        parent.removeEventListener('pointerleave', handleLeave);
      }
    };
  }, [particleCount, maxDistance, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

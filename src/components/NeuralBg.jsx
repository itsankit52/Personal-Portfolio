import { useEffect, useRef } from 'react';

/**
 * Full-viewport canvas — AI neural-node network with mouse interaction.
 * Cyan nodes connected by lines. Mouse creates a repulsion field.
 */
export default function NeuralBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const PARTICLE_COUNT = window.innerWidth < 768 ? 35 : 80;
    let particles = [];
    let mouse = { x: -9999, y: -9999 };
    let rafId;
    let W = 0, H = 0;

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    }

    class Node {
      constructor() { this.reset(); }
      reset() {
        this.x  = Math.random() * W;
        this.y  = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.r  = Math.random() * 1.4 + 0.5;
        this.baseR = this.r;
        this.a  = Math.random() * 0.55 + 0.15;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        // Wrap
        if (this.x < 0) this.x = W;
        if (this.x > W) this.x = 0;
        if (this.y < 0) this.y = H;
        if (this.y > H) this.y = 0;
        // Mouse repulsion
        const dx = mouse.x - this.x, dy = mouse.y - this.y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 110) {
          const f = (110 - d) / 110;
          this.x -= dx * f * 0.035;
          this.y -= dy * f * 0.035;
          this.r  = this.baseR + f * 2.2;
        } else {
          this.r = this.baseR;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 217, 255, ${this.a})`;
        ctx.fill();
      }
    }

    resize();
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Node());

    const onMove  = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = ()  => { mouse.x = -9999; mouse.y = -9999; };
    const onResize = () => { resize(); };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', onResize);

    function draw() {
      ctx.clearRect(0, 0, W, H);

      // Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d  = Math.sqrt(dx * dx + dy * dy);
          if (d < 125) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0, 217, 255, ${(1 - d / 125) * 0.18})`;
            ctx.lineWidth   = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
        // Mouse thread
        const dx = mouse.x - particles[i].x;
        const dy = mouse.y - particles[i].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - d / 150) * 0.35})`;
          ctx.lineWidth   = 0.7;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Nodes
      particles.forEach((p) => { p.update(); p.draw(); });

      rafId = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed', inset: 0,
        width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none',
        opacity: 0.3,
      }}
    />
  );
}

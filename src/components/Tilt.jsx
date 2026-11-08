import { useRef } from 'react';

/**
 * Tilt — pointer-driven 3D card tilt using pure CSS transforms.
 * Zero external dependencies.
 *
 * Props
 *   max       – maximum tilt angle in degrees (default 7)
 *   className / style – forwarded to the inner div
 */
export default function Tilt({ children, max = 7, className = '', style }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 … 0.5
    const y = (e.clientY - rect.top)  / rect.height - 0.5;  // -0.5 … 0.5
    const rotY =  x * max;
    const rotX = -y * max;
    el.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{
        transformStyle: 'preserve-3d',
        transition: 'transform 0.18s cubic-bezier(0.4,0,0.2,1)',
        willChange: 'transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

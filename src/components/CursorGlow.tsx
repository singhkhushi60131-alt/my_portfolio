import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let rafId = 0;
    let targetX = -400;
    let targetY = -400;

    const update = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${targetX - 220}px, ${targetY - 220}px, 0)`;
      }
      rafId = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-0 w-[440px] h-[440px] rounded-full opacity-35 blur-[90px] hidden lg:block"
      style={{
        background:
          'radial-gradient(circle, rgba(59,130,246,0.22) 0%, rgba(99,102,241,0.12) 45%, transparent 72%)',
        transform: 'translate3d(-500px, -500px, 0)',
      }}
    />
  );
}

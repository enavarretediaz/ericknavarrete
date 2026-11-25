import { useRef, useState, type ReactNode } from 'react';

interface InteractiveDepthCardProps {
  children: ReactNode;
  reducedMotion: boolean;
  variant?: 'elevated' | 'subsurface';
  className?: string;
}

export function InteractiveDepthCard({
  children,
  reducedMotion,
  variant = 'elevated',
  className = '',
}: InteractiveDepthCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, hovered: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      hovered: true,
    });
  };

  const handlePointerLeave = () => {
    setSpot((prev) => ({ ...prev, hovered: false }));
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden ${
        variant === 'elevated' ? 'depth-card-lg rounded-[24px]' : 'depth-subsurface rounded-[20px]'
      } transition-all duration-300 ease-out ${
        reducedMotion ? '' : 'hover:-translate-y-1.5'
      } ${className}`}
      style={{
        boxShadow:
          spot.hovered && !reducedMotion
            ? '0 32px 68px -18px rgba(102, 55, 133, 0.36), var(--shadow-card-lg)'
            : undefined,
      }}
    >
      {/* Pointer-Tracking Ambient Violet + Yellow Specular Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.hovered && !reducedMotion ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(255, 236, 102, 0.12), rgba(134, 82, 168, 0.16) 45%, transparent 74%)`,
        }}
      />

      {/* Animated Top Gradient Accent Line Revealed on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-6 right-6 h-[2px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
        style={{
          background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-secondary) 100%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

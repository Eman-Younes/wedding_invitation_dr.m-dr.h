import { useMemo } from 'react';

interface Heart {
  left: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  rotate: number;
}

const COLORS = ['#c9a96a', '#e3cfa3', '#9fb8d1', '#d8c79a', '#b8d4e3', '#f0c89b'];

export default function FallingHearts({ count = 30 }: { count?: number }) {
  const hearts = useMemo<Heart[]>(() => {
    return Array.from({ length: count }).map(() => ({
      left: Math.random() * 100,
      delay: Math.random() * 12,
      duration: 8 + Math.random() * 10,
      size: 10 + Math.random() * 18,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotate: Math.random() * 360,
    }));
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {hearts.map((h, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            color: h.color,
            fontSize: `${h.size}px`,
            transform: `rotate(${h.rotate}deg)`,
          }}
        >
          <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21s-7.5-4.6-9.5-9.4C1 7.7 3.5 4 7.2 4c2 0 3.6 1 4.8 2.6C13.2 5 14.8 4 16.8 4 20.5 4 23 7.7 21.5 11.6 19.5 16.4 12 21 12 21z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

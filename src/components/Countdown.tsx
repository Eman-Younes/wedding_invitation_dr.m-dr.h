import { useEffect, useState } from 'react';

const TARGET = new Date('2026-05-25T20:00:00+02:00').getTime();

function diff() {
  const now = Date.now();
  const d = Math.max(0, TARGET - now);
  return {
    days: Math.floor(d / (1000 * 60 * 60 * 24)),
    hours: Math.floor((d / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((d / (1000 * 60)) % 60),
    seconds: Math.floor((d / 1000) % 60),
  };
}

export default function Countdown() {
  const [t, setT] = useState(diff());
  useEffect(() => {
    const i = setInterval(() => setT(diff()), 1000);
    return () => clearInterval(i);
  }, []);

  const cells = [
    { label: 'يوم', value: t.days },
    { label: 'ساعة', value: t.hours },
    { label: 'دقيقة', value: t.minutes },
    { label: 'ثانية', value: t.seconds },
  ];

  return (
    <div className="flex justify-center gap-3 sm:gap-5" dir="rtl">
      {cells.map((c) => (
        <div
          key={c.label}
          className="flex w-16 sm:w-20 flex-col items-center rounded-xl bg-white px-2 py-3 shadow-md ring-1 ring-[#e3cfa3]/40"
        >
          <span className="font-display text-2xl sm:text-3xl text-[#1f3a5f]">
            {String(c.value).padStart(2, '0')}
          </span>
          <span className="mt-1 text-xs text-[#6b87a3]">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

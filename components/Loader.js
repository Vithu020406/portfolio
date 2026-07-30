'use client';
import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`loader ${done ? 'done' : ''}`}>
      <div className="flex flex-col items-center gap-3.5">
        <svg className="loader-pulse" viewBox="0 0 240 60" preserveAspectRatio="none">
          <polyline points="0,30 40,30 55,30 65,8 75,52 85,30 100,30 120,30 135,30 145,12 155,48 165,30 180,30 240,30" />
        </svg>
        <span className="font-display font-extrabold tracking-[4px] text-2xl">
          VS<span className="text-accent">.</span>
        </span>
      </div>
    </div>
  );
}

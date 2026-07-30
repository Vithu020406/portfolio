'use client';
import { useEffect, useRef, useState } from 'react';

export default function ChromeExtras() {
  const glowRef = useRef(null);
  const barRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    function onMove(e) {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
      }
    }
    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (barRef.current) barRef.current.style.width = pct + '%';
      setShowTop(scrollTop > 500);
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="cursor-glow" />
      <div className="fixed top-0 left-0 w-full h-[3px] z-[1001] bg-white/5">
        <div ref={barRef} className="h-full w-0" style={{ background: 'linear-gradient(90deg,#00E5FF,#7C4DFF,#00FFC6)', boxShadow: '0 0 12px #00E5FF' }} />
      </div>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`to-top fixed bottom-6 right-6 z-[900] w-[46px] h-[46px] rounded-full btn-primary flex items-center justify-center text-lg ${
          showTop ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-5'
        }`}
      >
        ↑
      </button>
    </>
  );
}

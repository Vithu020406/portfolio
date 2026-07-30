'use client';
import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import RippleButton from './RippleButton';

const PHRASES = [
  'Future Health Technology Developer',
  'Full Stack Developer',
  'UI/UX Designer',
  'AI Enthusiast',
];

function useTyping() {
  const [text, setText] = useState('');
  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function loop() {
      const current = PHRASES[phraseIndex];
      if (!deleting) {
        charIndex++;
        setText(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timer = setTimeout(loop, 1600);
          return;
        }
      } else {
        charIndex--;
        setText(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
        }
      }
      timer = setTimeout(loop, deleting ? 35 : 65);
    }
    loop();
    return () => clearTimeout(timer);
  }, []);
  return text;
}

function Counter({ target, suffix = '' }) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const duration = 1400;
            const start = performance.now();
            function tick(now) {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.floor(eased * target));
              if (progress < 1) requestAnimationFrame(tick);
              else setValue(target);
            }
            requestAnimationFrame(tick);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="stat-num font-display font-extrabold text-3xl">
      {value}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const typed = useTyping();
  const [showCV, setShowCV] = useState(false);

  useEffect(() => {
    if (!showCV) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setShowCV(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showCV]);

  return (
    <section
      id="home"
      className="min-h-screen grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] items-center gap-10 px-[6%] pt-[140px] pb-[100px] relative"
    >
      <div>
        <Reveal className="font-display text-accent tracking-[3px] text-xs uppercase mb-3.5">
          Batticaloa, Sri Lanka
        </Reveal>

        <Reveal as="h1" className="font-display font-extrabold leading-[1.15] text-[clamp(2.2rem,5vw,3.6rem)] flex flex-col mb-4">
          <span>Vithushan</span>
          <span className="gradient-text">Sivanantharasa</span>
        </Reveal>

        <Reveal className="font-display text-[clamp(1rem,2.2vw,1.35rem)] text-primary min-h-[2em] mb-4 font-semibold">
          <span>{typed}</span>
          <span className="cursor-blink">|</span>
        </Reveal>

        <Reveal as="p" className="text-[#9AA6C3] max-w-[520px] mb-8">
          Undergraduate — Honours Health Information &amp; Communication Technology
        </Reveal>

        <Reveal className="flex gap-4 flex-wrap mb-12">
          <RippleButton href="#contact" className="btn-primary rounded-full px-[30px] py-3.5 text-sm font-semibold">
            Let&apos;s Connect
          </RippleButton>
          <RippleButton href="#" className="btn-outline rounded-full px-[30px] py-3.5 text-sm font-semibold" onClick={(e) => {
            e.preventDefault();
            setShowCV(true);
          }}>
            View CV
          </RippleButton>
          <a
            href="/VITHUSHAN%20SIVANANTHARASA.pdf"
            download
            className="btn-outline rounded-full px-[30px] py-3.5 text-sm font-semibold inline-flex items-center justify-center"
          >
            Download CV
          </a>
        </Reveal>

        <Reveal className="flex gap-10 flex-wrap">
          <div className="flex flex-col">
            <span><Counter target={5} suffix="+" /></span>
            <span className="text-[#9AA6C3] text-xs">Projects Built</span>
          </div>
          <div className="flex flex-col">
            <span><Counter target={3} /></span>
            <span className="text-[#9AA6C3] text-xs">Languages Spoken</span>
          </div>
          <div className="flex flex-col">
            <span><Counter target={2027} /></span>
            <span className="text-[#9AA6C3] text-xs">Graduating Year</span>
          </div>
        </Reveal>
      </div>

      <Reveal className="relative flex flex-col items-center">
        <div className="relative w-[320px] h-[320px] flex items-center justify-center">
          <div className="portrait-glow" />
          <div className="portrait-frame relative w-[260px] h-[260px] rounded-full border border-white/15 overflow-hidden flex items-center justify-center bg-slate-900/50">
            <img
              src="/yash.png"
              alt="Vithushan Sivanantharasa"
              className="w-full h-full object-contain object-center rounded-full bg-slate-950/60"
            />
          </div>
          <svg className="orbit-spin absolute inset-0 w-full h-full" viewBox="0 0 300 300">
            <circle cx="150" cy="150" r="140" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1" strokeDasharray="4 8" />
          </svg>
          <div className="orbit-node absolute top-0 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full glass flex items-center justify-center font-display text-xs font-bold text-primary">FS</div>
          <div className="orbit-node absolute top-1/2 -right-2.5 -translate-y-1/2 w-11 h-11 rounded-full glass flex items-center justify-center font-display text-xs font-bold text-primary" style={{ animationDelay: '-1s' }}>HI</div>
          <div className="orbit-node absolute bottom-0 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full glass flex items-center justify-center font-display text-xs font-bold text-primary" style={{ animationDelay: '-2s' }}>UX</div>
          <div className="orbit-node absolute top-1/2 -left-2.5 -translate-y-1/2 w-11 h-11 rounded-full glass flex items-center justify-center font-display text-xs font-bold text-primary" style={{ animationDelay: '-3s' }}>AI</div>
        </div>

        {/* Signature element: living ECG line fusing Health + Technology */}
        <svg className="w-full max-w-[380px] h-[70px] mt-6 opacity-90" viewBox="0 0 400 90" preserveAspectRatio="none">
          <polyline className="ecg-path" points="0,45 40,45 55,45 65,15 75,75 85,45 105,45 130,45 145,20 160,70 175,45 200,45 400,45" />
          <circle className="ecg-dot" r="4" />
        </svg>
      </Reveal>

      <a href="#about" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#9AA6C3] text-[.72rem] tracking-[2px] uppercase">
        <span className="w-6 h-[38px] border-2 border-white/15 rounded-[14px] flex justify-center pt-1.5">
          <span className="scroll-wheel w-1 h-2 rounded-sm bg-accent" />
        </span>
        Scroll
      </a>

      {showCV ? (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setShowCV(false)}
          onTouchStart={() => setShowCV(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <div
            className="relative w-full max-w-5xl rounded-3xl border border-white/20 bg-[#0b0f19] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-sm uppercase tracking-[.3em] text-accent">Resume Preview</p>
                <h2 id="cv-modal-title" className="mt-1 text-xl font-semibold text-white">Vithushan Sivanantharasa CV</h2>
              </div>
              <button
                onClick={() => setShowCV(false)}
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
                aria-label="Close CV preview"
              >
                Close
              </button>
            </div>

            <div className="h-[72vh] bg-[#0e1321]">
              <iframe
                src="/VITHUSHAN%20SIVANANTHARASA.pdf"
                title="Vithushan Sivanantharasa CV"
                className="w-full h-full"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/10 px-6 py-4 bg-[#090c15]">
              <p className="text-sm text-[#9AA6C3]">If the preview does not load, use the button below to download your CV.</p>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setShowCV(false)}
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-accent px-5 py-3 text-sm font-semibold text-black transition hover:bg-accent/90"
                >
                  Close
                </button>
                <a
                  href="/VITHUSHAN%20SIVANANTHARASA.pdf"
                  download
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

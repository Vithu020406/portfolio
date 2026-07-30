'use client';
import { useEffect, useRef } from 'react';
import Reveal from './Reveal';

const LANGS = [
  { name: 'Tamil', level: 'Native', width: 100 },
  { name: 'English', level: 'Professional Working Proficiency', width: 80 },
  { name: 'Sinhala', level: 'Very Good', width: 75 },
];

function LangBars() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.querySelectorAll('.bar-fill').forEach((bar) => {
              bar.style.width = bar.dataset.width + '%';
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="glass p-8 h-fit transition-transform duration-300 hover:-translate-y-1.5">
      <h3 className="font-display mb-6 text-lg">Languages</h3>
      {LANGS.map((l) => (
        <div key={l.name} className="mb-5">
          <div className="flex justify-between mb-2 text-sm">
            <span>{l.name}</span>
            <small className="text-[#9AA6C3]">{l.level}</small>
          </div>
          <div className="w-full h-2 rounded-md bg-white/5 overflow-hidden">
            <div className="bar-fill" data-width={l.width} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-[120px] px-[6%]">
      <Reveal className="text-center max-w-[680px] mx-auto mb-16" as="div">
        <p className="font-display text-accent tracking-[3px] text-xs uppercase mb-3">About</p>
        <h2 className="font-display font-bold text-[clamp(1.6rem,3.4vw,2.4rem)]">
          Building at the intersection of <span className="gradient-text">healthcare &amp; code</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_0.9fr] gap-12 max-w-[1100px] mx-auto">
        <Reveal>
          <p className="text-[#9AA6C3] mb-4">
            Innovative undergraduate in Honours Health Information &amp; Communication Technology with practical
            experience across software development, frontend and backend engineering, databases, UI/UX design,
            robotics, and healthcare applications.
          </p>
          <p className="text-[#9AA6C3] mb-4">
            Passionate about developing real-world software solutions that improve people&apos;s lives — with a
            growing focus on Artificial Intelligence, Health Informatics, Web Development, Mobile Applications, IoT,
            and Cloud Computing.
          </p>
          <p className="text-[#9AA6C3] mb-4">
            Currently seeking internship opportunities to contribute technical knowledge while learning from
            experienced professionals in the field.
          </p>

          <div className="flex flex-col gap-4 mt-8">
            <div className="flex items-start gap-3.5">
              <span className="w-[38px] h-[38px] flex-shrink-0 rounded-full glass flex items-center justify-center text-primary">✆</span>
              <div>
                <small className="block text-[#9AA6C3] text-[.72rem] uppercase tracking-wide">Phone</small>
                <a href="tel:0703311147">070 331 1147</a>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="w-[38px] h-[38px] flex-shrink-0 rounded-full glass flex items-center justify-center text-primary">✉</span>
              <div>
                <small className="block text-[#9AA6C3] text-[.72rem] uppercase tracking-wide">Email</small>
                <a href="mailto:svithushan06@gmail.com">svithushan06@gmail.com</a>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <span className="w-[38px] h-[38px] flex-shrink-0 rounded-full glass flex items-center justify-center text-primary">⌖</span>
              <div>
                <small className="block text-[#9AA6C3] text-[.72rem] uppercase tracking-wide">Location</small>
                <span>80th Housing Scheme, Onthachimadam, Batticaloa, Sri Lanka</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <LangBars />
        </Reveal>
      </div>
    </section>
  );
}

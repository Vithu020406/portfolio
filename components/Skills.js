'use client';
import { useEffect, useRef } from 'react';
import Reveal from './Reveal';

const PROG_GROUPS = [
  {
    title: 'Programming Languages',
    rows: [
      ['C', 75],
      ['Java', 78],
      ['JavaScript', 88],
    ],
  },
  {
    title: 'Frontend',
    rows: [
      ['HTML5', 95],
      ['CSS3', 90],
      ['React.js', 80],
    ],
  },
  {
    title: 'Backend & Database',
    rows: [
      ['Node.js', 82],
      ['MySQL', 85],
      ['MongoDB', 80],
    ],
  },
];

const OTHER_TECH = ['Figma', 'Git', 'GitHub', 'UI/UX Design', 'Photography', 'Circuit Design', '2D Graphic Design'];
const SOFT_SKILLS = ['Leadership', 'Team Work', 'Communication', 'Teaching', 'Coordination', 'Problem Solving'];

function ProgressCard({ title, rows }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.querySelectorAll('.bar-fill').forEach((bar) => (bar.style.width = bar.dataset.width + '%'));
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
    <div ref={ref} className="glass p-[30px] transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-[0_18px_44px_rgba(0,229,255,0.14)]">
      <h3 className="font-display text-base mb-[22px]">{title}</h3>
      {rows.map(([label, width]) => (
        <div key={label} className="flex items-center gap-3.5 mb-4">
          <span className="w-[90px] flex-shrink-0 text-sm text-[#9AA6C3]">{label}</span>
          <div className="w-full h-2 rounded-md bg-white/5 overflow-hidden">
            <div className="bar-fill" data-width={width} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-[120px] px-[6%] bg-gradient-to-b from-transparent via-white/[.02] to-transparent">
      <Reveal className="text-center max-w-[680px] mx-auto mb-16">
        <p className="font-display text-accent tracking-[3px] text-xs uppercase mb-3">Toolkit</p>
        <h2 className="font-display font-bold text-[clamp(1.6rem,3.4vw,2.4rem)]">
          Top <span className="gradient-text">Skills</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 max-w-[1200px] mx-auto">
        {PROG_GROUPS.map((g) => (
          <Reveal key={g.title}>
            <ProgressCard title={g.title} rows={g.rows} />
          </Reveal>
        ))}

        <Reveal className="glass p-[30px] transition-all duration-300 hover:-translate-y-2 hover:border-primary/40">
          <h3 className="font-display text-base mb-[22px]">Other Technologies</h3>
          <div className="flex flex-wrap gap-2.5">
            {OTHER_TECH.map((t) => (
              <span key={t} className="px-4 py-2 rounded-full text-xs bg-primary/[.08] border border-primary/25 text-primary transition-transform hover:-translate-y-0.5 hover:bg-primary/[.18]">
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="glass p-[30px] transition-all duration-300 hover:-translate-y-2 hover:border-primary/40">
          <h3 className="font-display text-base mb-[22px]">Soft Skills</h3>
          <div className="flex flex-wrap gap-2.5">
            {SOFT_SKILLS.map((t) => (
              <span key={t} className="px-4 py-2 rounded-full text-xs bg-secondary/10 border border-secondary/30 text-[#b7a4ff] transition-transform hover:-translate-y-0.5 hover:bg-secondary/20">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

'use client';
import Reveal from './Reveal';

const ITEMS = [
  {
    date: '2023 — 2027',
    title: 'B.Sc. (Hons) Health Information & Communication Technology',
    desc: 'Gampaha Wickramarachchi University of Indigenous Medicine, Faculty of Health Science Technology',
  },
  {
    date: '2024 — 2025',
    title: 'Diploma in English',
    desc: 'Wayamba University',
  },
  {
    date: '2024',
    title: 'Internet of Things with AI',
    desc: 'NOVI TECH R&D Private Limited, India',
  },
  {
    date: '2023',
    title: 'ICT & English Certificate Courses',
    desc: 'Headway English British School',
  },
  {
    date: 'GCE Advanced Level',
    title: 'BT / Kaluthawalai National School, Batticaloa',
    desc: 'Engineering Technology — C · ICT — C · Science for Technology — B · Z-Score 1.1121',
  },
  {
    date: 'Internship',
    title: 'IT Department, Kaluwanchikudy Base Hospital',
    desc: 'Batticaloa — hands-on exposure to healthcare IT systems and operations',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-[120px] px-[6%]">
      <Reveal className="text-center max-w-[680px] mx-auto mb-16">
        <p className="font-display text-accent tracking-[3px] text-xs uppercase mb-3">Journey</p>
        <h2 className="font-display font-bold text-[clamp(1.6rem,3.4vw,2.4rem)]">
          Education &amp; <span className="gradient-text">Experience</span>
        </h2>
      </Reveal>

      <div className="max-w-[840px] mx-auto">
        <div className="timeline-rail relative pl-[34px]">
          {ITEMS.map((item) => (
            <Reveal key={item.title} className="relative mb-[38px]">
              <div className="timeline-dot absolute -left-[34px] top-1.5 w-5 h-5 rounded-full" />
              <div className="glass p-[22px_26px] transition-transform duration-300 hover:translate-x-2 hover:border-primary/35">
                <span className="inline-block font-display text-[.72rem] tracking-wide text-accent uppercase mb-2">
                  {item.date}
                </span>
                <h3 className="text-[1.05rem] mb-1.5">{item.title}</h3>
                <p className="text-[#9AA6C3] text-sm">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

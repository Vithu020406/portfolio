'use client';
import Reveal from './Reveal';

const PROJECTS = [
  {
    num: '01',
    title: 'Easy Notes Application',
    desc: 'A modern note-taking app with a clean interface for creating, editing, deleting, and organizing notes efficiently.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    links: [['Live Demo', false], ['GitHub', true]],
  },
  {
    num: '02',
    title: 'AidMe — First Aid Application',
    desc: 'A healthcare mobile app offering emergency first-aid guidance, mental wellbeing support, offline first-aid info, emergency contacts, and AI-assisted health support.',
    tags: ['Kotlin', 'Firebase', 'Room DB', 'Jetpack Compose', 'MVVM'],
    links: [['Live Demo', false], ['GitHub', true]],
  },
  {
    num: '03',
    title: 'CraftZen.lk Website',
    desc: 'Designed and developed a modern, responsive business website from the ground up.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    links: [['Live Demo', false], ['GitHub', true]],
  },
  {
    num: '04',
    title: 'FoodFleet',
    desc: 'UI/UX design for a food delivery system, crafted end-to-end in Figma.',
    tags: ['Figma', 'UI/UX'],
    links: [['View Design', false]],
  },
  {
    num: '05',
    title: 'Smart Line Follower Robot with Path Memory',
    desc: 'An intelligent embedded-systems robot capable of remembering and following previously learned paths.',
    tags: ['Embedded Systems', 'Robotics', 'Circuit Design'],
    links: [['Details', true]],
  },
];

function ProjectCard({ p }) {
  function handleMouseMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = (y / rect.height - 0.5) * -8;
    const rotateY = (x / rect.width - 0.5) * 8;
    card.style.transform = `translateY(-12px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    const glow = card.querySelector('.project-glow');
    if (glow) {
      glow.style.left = x - 110 + 'px';
      glow.style.top = y - 110 + 'px';
    }
  }
  function handleMouseLeave(e) {
    e.currentTarget.style.transform = '';
  }

  return (
    <article
      className="project-card relative p-8 rounded-[22px] glass overflow-hidden hover:shadow-[0_24px_50px_rgba(0,229,255,0.18)]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-glow" />
      <span className="font-display font-extrabold text-sm text-secondary opacity-70">{p.num}</span>
      <h3 className="text-[1.15rem] my-3.5 font-display font-semibold">{p.title}</h3>
      <p className="text-[#9AA6C3] text-sm mb-[18px]">{p.desc}</p>
      <div className="flex flex-wrap gap-2 mb-[22px]">
        {p.tags.map((t) => (
          <span key={t} className="text-[.7rem] px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#9AA6C3]">
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-3">
        {p.links.map(([label, ghost]) => (
          <a
            key={label}
            href="#"
            className={`mini-btn text-[.8rem] px-[18px] py-[9px] rounded-full font-semibold ${ghost ? 'ghost' : ''}`}
          >
            {label}
          </a>
        ))}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-[120px] px-[6%] bg-gradient-to-b from-transparent via-white/[.02] to-transparent">
      <Reveal className="text-center max-w-[680px] mx-auto mb-16">
        <p className="font-display text-accent tracking-[3px] text-xs uppercase mb-3">Work</p>
        <h2 className="font-display font-bold text-[clamp(1.6rem,3.4vw,2.4rem)]">
          Featured <span className="gradient-text">Projects</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[30px] max-w-[1200px] mx-auto">
        {PROJECTS.map((p) => (
          <Reveal key={p.num}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

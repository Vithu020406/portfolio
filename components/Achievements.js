'use client';
import Reveal from './Reveal';

const CERTS = [
  'Human Resource Management',
  'Business Management & Marketing',
  'Internet of Things with AI',
  'Skills Development Training Program — GWUIM',
];

const SPORTS = [
  'Head Leader — Scout',
  'Cricket Player — Inter Faculty, GWUIM',
  'Volleyball Player',
  'Elle Player',
  'Relay Runner — BT/Kaluthawalai National School',
  'Athlete — Running Race, High Jump, Long Jump',
];

function Block({ title, icon, items }) {
  return (
    <Reveal className="max-w-[1100px] mx-auto mb-[50px]">
      <h3 className="font-display text-lg mb-[22px] text-primary">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
        {items.map((text) => (
          <div key={text} className="flex items-center gap-3.5 p-[18px_20px] rounded-2xl glass transition-transform duration-300 hover:-translate-y-1.5 hover:border-accent/35">
            <span className="text-accent text-xl flex-shrink-0">{icon}</span>
            <p className="text-sm">{text}</p>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="py-[120px] px-[6%]">
      <Reveal className="text-center max-w-[680px] mx-auto mb-16">
        <p className="font-display text-accent tracking-[3px] text-xs uppercase mb-3">Recognition</p>
        <h2 className="font-display font-bold text-[clamp(1.6rem,3.4vw,2.4rem)]">
          Certifications, Honours &amp; <span className="gradient-text">Activities</span>
        </h2>
      </Reveal>

      <Block title="Certifications" icon="◈" items={CERTS} />
      <Block title="Sports & Leadership" icon="✦" items={SPORTS} />
    </section>
  );
}

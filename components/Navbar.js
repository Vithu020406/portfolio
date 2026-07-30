'use client';
import { useEffect, useState } from 'react';

const LINKS = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['projects', 'Projects'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
      let current = 'home';
      document.querySelectorAll('section[id]').forEach((sec) => {
        const top = sec.offsetTop - 140;
        if (window.scrollY >= top) current = sec.id;
      });
      setActive(current);
    }
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[1000] flex items-center justify-between px-[6%] transition-all duration-300 ${
        scrolled ? 'bg-bgdark/75 backdrop-blur-xl border-b border-white/10 py-3' : 'py-[18px] border-b border-transparent'
      }`}
    >
      <a href="#home" className="font-display font-extrabold text-2xl tracking-[2px]">
        VS<span className="text-accent">.</span>
      </a>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        className="md:hidden flex flex-col gap-[5px] z-[1002]"
      >
        <span className="w-[26px] h-[2px] bg-white transition-transform" />
        <span className="w-[26px] h-[2px] bg-white transition-transform" />
        <span className="w-[26px] h-[2px] bg-white transition-transform" />
      </button>

      <ul
        className={`fixed md:static top-0 right-0 h-screen md:h-auto w-[min(78vw,320px)] md:w-auto
        bg-[rgba(11,15,25,0.96)] md:bg-transparent backdrop-blur-2xl md:backdrop-blur-0
        flex-col md:flex-row justify-center md:justify-start items-start md:items-center
        p-10 md:p-0 gap-[26px] md:gap-8 border-l md:border-l-0 border-white/10
        transition-[right] duration-500 flex
        ${open ? 'right-0' : '-right-full md:right-0'}`}
      >
        {LINKS.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`nav-link text-sm tracking-wide transition-colors ${
                active === id ? 'active text-white' : 'text-[#9AA6C3] hover:text-white'
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative pt-[60px] text-center overflow-hidden">
      <svg className="w-full h-20 block" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,40 C240,100 480,0 720,40 C960,80 1200,10 1440,50 L1440,120 L0,120 Z" fill="rgba(255,255,255,.03)" />
      </svg>
      <div className="px-[6%] pb-10 bg-white/[.02]">
        <a href="#home" className="font-display font-extrabold text-2xl tracking-[2px] inline-block mb-3.5">
          VS<span className="text-accent">.</span>
        </a>
        <p className="text-[#9AA6C3] text-sm max-w-[480px] mx-auto">
          Future Health Technology Developer · Full Stack Developer · UI/UX Designer · AI Enthusiast
        </p>
        <p className="mt-3.5 text-xs">© {year} Vithushan Sivanantharasa. All rights reserved.</p>
      </div>
    </footer>
  );
}

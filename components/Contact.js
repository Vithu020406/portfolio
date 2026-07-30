'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import RippleButton from './RippleButton';

function Field({ id, label, type = 'text', textarea = false }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <div className="form-field relative mb-7">
      <Tag
        id={id}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        required
        placeholder=" "
        className="w-full bg-transparent border-0 border-b border-white/15 py-3 px-1 text-[.95rem] outline-none resize-none"
      />
      <label htmlFor={id} className="absolute left-1 top-3 text-[#9AA6C3] text-[.95rem] pointer-events-none transition-all duration-300">
        {label}
      </label>
      <span className="field-line" />
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setStatus('Sending...');
    setTimeout(() => {
      setStatus("Thanks for reaching out! I'll get back to you soon.");
      e.target.reset();
    }, 900);
  }

  return (
    <section id="contact" className="py-[120px] px-[6%] bg-gradient-to-b from-transparent via-white/[.02] to-transparent">
      <Reveal className="text-center max-w-[680px] mx-auto mb-16">
        <p className="font-display text-accent tracking-[3px] text-xs uppercase mb-3">Get In Touch</p>
        <h2 className="font-display font-bold text-[clamp(1.6rem,3.4vw,2.4rem)]">
          Let&apos;s build something <span className="gradient-text">great</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.9fr] gap-11 max-w-[1100px] mx-auto">
        <Reveal as="form" onSubmit={handleSubmit} className="glass p-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field id="name" label="Your Name" />
            <Field id="email" label="Your Email" type="email" />
          </div>
          <Field id="subject" label="Subject" />
          <Field id="message" label="Your Message" textarea />
          <RippleButton type="submit" href={undefined} className="btn-primary rounded-full py-3.5 text-sm font-semibold w-full">
            Send Message
          </RippleButton>
          <p className="mt-4 text-sm text-accent min-h-[1.2em]">{status}</p>
        </Reveal>

        <Reveal className="flex flex-col gap-6">
          <div className="glass p-8">
            <h3 className="font-display mb-[22px] text-lg">Contact Info</h3>
            <div className="flex items-center gap-3.5 mb-4 text-sm">
              <span className="w-9 h-9 rounded-full bg-primary/[.08] border border-primary/25 flex items-center justify-center text-primary flex-shrink-0">✆</span>
              <a href="tel:0703311147">070 331 1147</a>
            </div>
            <div className="flex items-center gap-3.5 mb-4 text-sm">
              <span className="w-9 h-9 rounded-full bg-primary/[.08] border border-primary/25 flex items-center justify-center text-primary flex-shrink-0">✉</span>
              <a href="mailto:svithushan06@gmail.com">svithushan06@gmail.com</a>
            </div>
            <div className="flex items-center gap-3.5 mb-4 text-sm">
              <span className="w-9 h-9 rounded-full bg-primary/[.08] border border-primary/25 flex items-center justify-center text-primary flex-shrink-0">⌖</span>
              <span>Onthachimadam, Batticaloa, Sri Lanka</span>
            </div>

            <div className="flex gap-3 mt-6">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="social-icon w-[42px] h-[42px] rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-[.7rem] font-bold tracking-wide"
              >
                GH
              </a>
              <a
                href="https://www.linkedin.com/in/vithushan-sivanantharasa-96411a326?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="social-icon w-[42px] h-[42px] rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-[.7rem] font-bold tracking-wide"
              >
                IN
              </a>
              <a
                href="https://www.facebook.com/share/1Biumbue2e/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="social-icon w-[42px] h-[42px] rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-[.7rem] font-bold tracking-wide"
              >
                FB
              </a>
              <a
                href="https://www.instagram.com/yzyash2026?igsh=aWhyaThtanAwNzk4"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="social-icon w-[42px] h-[42px] rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-[.7rem] font-bold tracking-wide"
              >
                IG
              </a>
            </div>
          </div>

          <div className="relative h-[200px] rounded-[22px] overflow-hidden glass flex flex-col items-center justify-center gap-2">
            <div className="map-grid" />
            <span className="z-[1] text-[1.8rem]">📍</span>
            <p className="z-[1] text-[#9AA6C3] text-sm">Batticaloa, Sri Lanka</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

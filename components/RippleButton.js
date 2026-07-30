'use client';

export default function RippleButton({ href = '#', className = '', children, onClick, type = 'button' }) {
  function handleClick(e) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const circle = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    circle.className = 'ripple-circle';
    circle.style.width = circle.style.height = size + 'px';
    circle.style.left = e.clientX - rect.left - size / 2 + 'px';
    circle.style.top = e.clientY - rect.top - size / 2 + 'px';
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
    if (onClick) onClick(e);
  }

  if (href !== undefined && type !== 'submit') {
    return (
      <a href={href} onClick={handleClick} className={`relative overflow-hidden inline-flex items-center justify-center ${className}`}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button type={type} onClick={handleClick} className={`relative overflow-hidden inline-flex items-center justify-center ${className}`}>
      <span>{children}</span>
    </button>
  );
}

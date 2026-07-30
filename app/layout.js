import { Orbitron, Poppins } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800', '900'],
  variable: '--font-orbitron',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  title: 'Vithushan Sivanantharasa — Health Tech & Full Stack Developer',
  description:
    'Portfolio of Vithushan Sivanantharasa — Undergraduate in Health Information & Communication Technology, Full Stack Developer, UI/UX Designer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${orbitron.variable} ${poppins.variable}`}>
      <body className="font-body">{children}</body>
    </html>
  );
}

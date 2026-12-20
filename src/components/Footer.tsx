import { Github, Heart, Linkedin, Mail, SlidersHorizontal } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';

interface FooterProps {
  personal: PortfolioData['personal'];
  onOpenCustomize: () => void;
}

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ personal, onOpenCustomize }: FooterProps) {
  const cleanEmail = personal.email.replace(/[\[\]]/g, '');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#05070D]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-800/70">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold text-white hover:text-blue-400 transition-colors"
            >
              {personal.name}
            </a>
            <p className="text-xs sm:text-sm text-slate-400 mt-1.5">{personal.title}</p>
          </div>

          <nav aria-label="Footer Quick Links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-[#0A0F1F] text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-[#0A0F1F] text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${cleanEmail}`}
              aria-label="Email"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-800 bg-[#0A0F1F] text-slate-300 hover:text-white hover:border-blue-500/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="font-mono tabular-nums">
            © {currentYear} {personal.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <span>Designed with passion</span>
              <Heart className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
            </span>

            <button
              type="button"
              onClick={onOpenCustomize}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-blue-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-1.5 py-1"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize Content</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

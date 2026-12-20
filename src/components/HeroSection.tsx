import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Mail, User } from 'lucide-react';
import { motion } from 'motion/react';
import type { PortfolioData } from '../data/portfolioData';

interface HeroSectionProps {
  personal: PortfolioData['personal'];
  onNotify: (message: string) => void;
}

export default function HeroSection({ personal, onNotify }: HeroSectionProps) {
  const roles = personal.typingRoles.length > 0 ? personal.typingRoles : ['Software Developer'];
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [personal.profileImage]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayedText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex % roles.length];
    let timer: number;

    if (!isDeleting && displayedText === currentRole) {
      timer = window.setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    } else {
      const nextLength = isDeleting ? displayedText.length - 1 : displayedText.length + 1;
      const speed = isDeleting ? 42 : 76;
      timer = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, nextLength));
      }, speed);
    }

    return () => window.clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = personal.resumeUrl || '/resume.pdf';
    link.download = personal.resumeFileName || 'Resume_BTech_CSE.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotify(`Downloading ${personal.resumeFileName || 'resume.pdf'}...`);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 border-b border-slate-800/60"
    >
      {/* Animated Atmospheric Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-grid-pattern absolute inset-0 opacity-80" />
        <div className="animate-aurora-slow absolute -top-32 -left-24 w-[540px] h-[540px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="animate-aurora-reverse absolute top-12 -right-24 w-[480px] h-[480px] rounded-full bg-indigo-600/20 blur-[125px]" />
        <div className="absolute bottom-0 left-1/3 w-[420px] h-[300px] rounded-full bg-violet-700/12 blur-[120px]" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm sm:text-base font-medium text-blue-300/95 tracking-wide mb-4">
              {personal.title}
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.8vw,4.1rem)] italic font-normal tracking-tight text-white leading-[1.08] mb-5">
              {personal.name}
            </h1>

            {/* Animated Typing Effect */}
            <div className="flex items-center gap-2 text-lg sm:text-xl font-medium text-slate-200 mb-6 min-h-[32px]">
              <span className="text-slate-400">Aspiring</span>
              <span className="font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-400">
                {displayedText}
              </span>
              <span
                aria-hidden="true"
                className="inline-block w-[2px] h-5 bg-blue-400 animate-pulse"
              />
            </div>

            <p className="text-[15px] sm:text-base leading-relaxed text-slate-300 max-w-2xl mb-8">
              {personal.heroIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-9">
              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl transition-all duration-200 shadow-[0_12px_30px_-10px_rgba(59,130,246,0.65)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#06080F]"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <a
                href="#skills"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-slate-100 glass-surface hover:border-blue-400/50 hover:text-white rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Explore My Skills</span>
                <ArrowDownRight className="w-4 h-4 text-blue-400" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-slate-400 mr-1">Connect</span>
              <a
                href={personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl glass-surface text-slate-300 hover:text-white hover:border-blue-400/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personal.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl glass-surface text-slate-300 hover:text-white hover:border-blue-400/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personal.email.replace(/[\[\]]/g, '')}`}
                aria-label="Send Email"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl glass-surface text-slate-300 hover:text-white hover:border-blue-400/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: Circular Profile Photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <div className="relative flex items-center justify-center">
              {/* Subtle ambient glow behind circular portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[50%] bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-violet-500/20 blur-2xl"
              />

              {/* Circular Frame: equal width and height, border-radius 50%, subtle border & soft shadow */}
              <div className="relative w-64 h-64 sm:w-76 sm:h-76 lg:w-[350px] lg:h-[350px] rounded-[50%] p-2 glass-surface border border-blue-400/30 shadow-[0_24px_60px_-14px_rgba(59,130,246,0.42)]">
                <div className="w-full h-full rounded-[50%] overflow-hidden bg-[#0A0F1F] border border-slate-700/60">
                  {!imgError ? (
                    <img
                      src={personal.profileImage}
                      alt={personal.profileImageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full rounded-[50%] object-cover object-[50%_18%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#0B1226] via-[#0F172A] to-[#131736] p-6 text-center">
                      <div className="w-16 h-16 rounded-[50%] bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-300">
                        <User className="w-8 h-8" />
                      </div>
                      <p className="font-display text-base font-semibold text-white">
                        {personal.name}
                      </p>
                      <p className="text-xs text-slate-400 max-w-[200px]">
                        Add your photo via Customize Content or portfolioData.ts
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { PortfolioData } from '../data/portfolioData';

interface ContactSectionProps {
  personal: PortfolioData['personal'];
  contact: PortfolioData['contact'];
  onNotify: (message: string) => void;
}

export default function ContactSection({
  personal,
  contact,
  onNotify,
}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const cleanEmail = personal.email.replace(/[\[\]]/g, '');

  const copyText = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      onNotify(`Copied ${field} to clipboard.`);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(`Select and copy: ${value}`);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-sm font-medium text-blue-400 mb-3">05. Contact</p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white max-w-2xl mb-4">
            {contact.heading}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mb-12">
            {contact.subtext}
          </p>

          <div className="glass-surface rounded-2xl p-6 sm:p-8 max-w-3xl">
            <h3 className="font-display text-lg font-semibold text-white mb-5">
              Direct Contact Information
            </h3>

            <div className="divide-y divide-slate-800/80">
              <div className="py-3.5 first:pt-0 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">Email</div>
                    <a
                      href={`mailto:${cleanEmail}`}
                      className="text-sm font-medium text-slate-100 hover:text-blue-300 transition-colors truncate block"
                    >
                      {personal.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(personal.email, 'email')}
                  aria-label="Copy email address"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">Phone</div>
                    <div className="text-sm font-medium text-slate-100 font-mono truncate">
                      {personal.phone}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText(personal.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="py-3.5 flex items-center gap-3">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400">Location</div>
                  <div className="text-sm font-medium text-slate-100">{personal.location}</div>
                </div>
              </div>

              <div className="py-3.5 flex items-center gap-3">
                <Linkedin className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">LinkedIn</div>
                  <a
                    href={personal.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-100 hover:text-blue-300 transition-colors truncate block"
                  >
                    {personal.linkedinUrl}
                  </a>
                </div>
              </div>

              <div className="py-3.5 last:pb-0 flex items-center gap-3">
                <Github className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <div className="text-xs text-slate-400">GitHub</div>
                  <a
                    href={personal.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-slate-100 hover:text-blue-300 transition-colors truncate block"
                  >
                    {personal.githubUrl}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

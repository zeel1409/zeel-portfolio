import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { ArrowUpRight, ArrowUp, Mail } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const socials = [
  { Icon: FaGithub, href: 'https://github.com/zeel1409', label: 'GitHub', external: true },
  { Icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/zeel-kadiya-5733a7349/', label: 'LinkedIn', external: true },
  { Icon: Mail, href: 'mailto:kadiyazeel209@gmail.com', label: 'Email', external: false },
];

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';

  return (
    <footer className="portfolio-section border-t border-white/15 px-6 py-7">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: scrollBehavior });
            }}
            className="font-semibold tracking-tight text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-violet"
            aria-label="zeel.dev, back to top"
          >
            zeel<span className="text-[#C776FF]">.dev</span>
          </a>
          <p className="mb-0 mt-1.5 text-[11px] text-slate-500">
            © {new Date().getFullYear()} Zeel Kadiya · Built with React, Node.js &amp; MongoDB
          </p>
        </div>

        <div className="flex items-center gap-2">
          {socials.map(({ Icon, href, label, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-xs text-slate-400 transition-colors hover:border-neon-violet/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-violet"
            >
              <Icon size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{label}</span>
              {external && <ArrowUpRight size={11} aria-hidden="true" />}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior })}
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-slate-400 transition-colors hover:border-neon-violet/50 hover:text-[#C776FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-violet"
            aria-label="Back to top"
          >
            <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

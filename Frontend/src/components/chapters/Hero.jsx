import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolio';

const profileFacts = [
  ['Focus', 'Full stack development'],
  ['Toolkit', 'React · Node.js · MongoDB'],
  ['Education', 'B.E. Information Technology'],
];

const socialLinks = [
  { label: 'GitHub', href: personalInfo.github, Icon: FaGithub },
  { label: 'LinkedIn', href: personalInfo.linkedin, Icon: FaLinkedin },
  { label: 'Email', href: `mailto:${personalInfo.email}`, Icon: Mail },
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const reveal = (delay = 0) => prefersReducedMotion
    ? {}
    : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.48, delay, ease: [0.2, 0.7, 0.2, 1] } };

  return (
    <section
      id="hero"
      className="portfolio-section relative flex min-h-[min(900px,100svh)] items-center overflow-hidden px-6 pb-16 pt-28 md:pb-20 md:pt-32"
    >
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,.75fr)] lg:gap-20">
        <div className="max-w-2xl">
          <motion.div
            {...reveal(0.05)}
            className="mb-6 inline-flex items-center gap-2.5 text-xs tracking-wide text-slate-400"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{personalInfo.role}</span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span>{personalInfo.location}</span>
          </motion.div>

          <motion.h1
            {...reveal(0.12)}
            className="mb-6 text-[clamp(2.75rem,6.2vw,5rem)] font-semibold leading-[1.04] tracking-[-0.065em] text-slate-100"
          >
            I build for the web,<br className="hidden sm:block" /> from interface{' '}
            <span className="text-neon-violet">to API.</span>
          </motion.h1>

          <motion.p
            {...reveal(0.2)}
            className="mb-4 max-w-xl text-base leading-7 text-slate-300 md:text-lg md:leading-8"
          >
            I’m {personalInfo.shortName}. I work across React interfaces, Node.js APIs, and MongoDB—
            taking features from the first screen to the data behind them.
          </motion.p>

          <motion.p
            {...reveal(0.27)}
            className="mb-8 max-w-xl text-sm leading-7 text-slate-400"
          >
            A B.E. graduate in Information Technology from GTU. I’ve built full stack products and
            production workflows with teams at Innovexis.in and AnveshnaAI.
          </motion.p>

          <motion.div {...reveal(0.34)} className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })}
              className="portfolio-primary inline-flex min-h-11 items-center gap-3 rounded-lg px-4 text-sm font-medium text-white transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-violet"
              id="view-work-cta"
            >
              View projects <ArrowDownRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })}
              className="inline-flex min-h-11 items-center gap-3 rounded-lg border border-white/20 px-4 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-neon-violet/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-violet"
            >
              Contact me <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div {...reveal(0.4)} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="inline-flex min-h-8 items-center gap-2 text-xs text-slate-400 transition-colors hover:text-neon-violet focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-violet"
              >
                <Icon size={15} aria-hidden="true" /> {label}
              </a>
            ))}
          </motion.div>

          <motion.div {...reveal(0.46)} className="mt-8 grid max-w-xl grid-cols-3 border-t border-white/15 pt-5">
            {[
              { value: '2', label: 'Internships' },
              { value: 'MERN', label: 'Core stack' },
              { value: '7.33', label: 'GTU CGPA' },
            ].map(({ value, label }, index) => (
              <div key={label} className={index ? 'border-l border-white/15 pl-4 sm:pl-6' : ''}>
                <div className="text-lg font-semibold tracking-tight text-slate-100">{value}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.12em] text-slate-500">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.aside
          {...reveal(0.24)}
          className="portfolio-surface w-full max-w-md justify-self-center overflow-hidden rounded-lg border border-white/15 lg:justify-self-end"
          aria-label="Developer profile"
        >
          <div className="portfolio-media relative h-56 overflow-hidden sm:h-64">
            <img
              src="/images/zeel.jpg"
              alt="Zeel Kadiya"
              className="h-full w-full object-cover object-[center_24%] saturate-[.78]"
              onError={(event) => { event.currentTarget.style.display = 'none'; }}
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808]/70 to-transparent" aria-hidden="true" />
            <span className="portfolio-keep-white absolute bottom-4 left-5 font-mono text-[10px] tracking-[.12em] text-white">01 / PROFILE</span>
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[.1em] text-slate-500">A little about me</p>
                <h2 className="text-lg font-semibold tracking-tight text-white">{personalInfo.shortName} Kadiya</h2>
              </div>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-neon-violet/40 font-mono text-xs text-[#C776FF]">ZK</span>
            </div>
            <div className="my-5 h-px bg-white/15" />
            <dl className="space-y-3">
              {profileFacts.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[82px_1fr] items-baseline gap-2 text-xs">
                  <dt className="text-slate-500">{label}</dt>
                  <dd className="m-0 text-slate-300">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-[10px] text-slate-500">
              <span>GTU · Class of 2026</span>
              <span className="text-base text-[#C776FF]" aria-hidden="true">✳</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

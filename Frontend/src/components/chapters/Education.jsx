import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { education } from '../../data/portfolio';

export default function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="portfolio-section relative scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#C776FF]">04 / Education</p>
            <h2 className="text-3xl font-semibold tracking-[-.045em] text-white md:text-4xl">
              Learning<span className="text-[#C776FF]">.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-md text-sm leading-6 text-slate-400">
            The academic foundation behind my work in software and information technology.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-3">
          {education.map((item, index) => (
            <motion.article
              key={`${item.institution}-${item.period}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : index * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
              className="portfolio-surface flex min-h-56 flex-col rounded-lg border border-white/15 p-5 md:p-6"
            >
              <div className="mb-7 flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-neon-violet/30 bg-neon-violet/10 text-[#C776FF]">
                  <GraduationCap size={19} aria-hidden="true" />
                </span>
                <span className="font-mono text-[10px] tracking-[.08em] text-slate-500">0{index + 1}</span>
              </div>

              <div className="flex-1">
                <h3 className="text-base font-semibold leading-6 tracking-tight text-white">{item.degree}</h3>
                <p className="mb-0 mt-2 text-sm leading-5 text-slate-300">{item.institution}</p>
                <p className="mb-0 mt-1 text-xs text-slate-500">{item.location}</p>
              </div>

              <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/15 pt-4">
                <div>
                  <p className="mb-1 font-mono text-[9px] uppercase tracking-[.1em] text-slate-500">Result</p>
                  <p className="m-0 text-sm font-medium text-[#C776FF]">{item.score}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-right font-mono text-[10px] text-slate-400">
                  {item.period}<ArrowUpRight size={12} aria-hidden="true" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

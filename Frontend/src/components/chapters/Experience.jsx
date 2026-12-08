import { motion, useReducedMotion } from 'framer-motion';
import { BriefcaseBusiness, CalendarDays, MapPin } from 'lucide-react';
import { experiences } from '../../data/portfolio';

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="experience" className="portfolio-section relative scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#C776FF]">01 / Background</p>
            <h2 className="text-3xl font-semibold tracking-[-.045em] text-white md:text-4xl">
              Experience<span className="text-[#C776FF]">.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-md text-sm leading-6 text-slate-400">
            Learning the craft through real products, practical engineering, and collaborative teams.
          </p>
        </motion.div>

        <div className="space-y-4">
          {experiences.map((experience, index) => (
            <motion.article
              key={`${experience.company}-${experience.period}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : index * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
              className="portfolio-surface rounded-lg border border-white/15 p-5 md:p-7"
            >
              <div className="flex flex-col gap-4 border-b border-white/15 pb-5 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.1em] text-slate-500">
                    <BriefcaseBusiness size={13} aria-hidden="true" />
                    <span>{experience.type}</span>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">
                    {experience.role}
                  </h3>
                  <p className="mt-1 text-sm text-[#C776FF]">{experience.company}</p>
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400 md:flex-col md:items-end md:gap-2">
                  <span className="inline-flex items-center gap-2"><CalendarDays size={13} aria-hidden="true" />{experience.period}</span>
                  <span className="inline-flex items-center gap-2"><MapPin size={13} aria-hidden="true" />{experience.location}</span>
                </div>
              </div>

              <ul className="my-5 space-y-3">
                {experience.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#740DF6]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {experience.tech.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Database, Layout, Server, Wrench } from 'lucide-react';
import { skills } from '../../data/portfolio';

const skillGroups = [
  { id: 'languages', title: 'Programming languages', note: 'Core foundations', Icon: Code2, items: skills.languages },
  { id: 'frontend', title: 'Frontend', note: 'Interfaces & component systems', Icon: Layout, items: skills.frontend },
  { id: 'backend', title: 'Backend', note: 'APIs, runtime & security', Icon: Server, items: skills.backend },
  { id: 'databases', title: 'Databases', note: 'Document & relational data', Icon: Database, items: skills.databases },
  { id: 'tools', title: 'Tools & workflow', note: 'Delivery, quality & collaboration', Icon: Wrench, items: skills.tools },
];

function SkillGroup({ group, index, prefersReducedMotion }) {
  const { id, title, note, Icon, items } = group;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : Math.min(index * 0.05, 0.18), ease: [0.2, 0.7, 0.2, 1] }}
      className={`portfolio-surface rounded-lg border border-white/15 p-5 md:p-6 ${id === 'tools' ? 'md:col-span-2' : ''}`}
    >
      <div className="mb-2 flex items-center gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-neon-violet/30 bg-neon-violet/10 text-[#C776FF]">
          <Icon size={17} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <p className="mt-0.5 text-[11px] text-slate-500">{note}</p>
        </div>
        <span className="ml-auto font-mono text-[10px] text-slate-500">{String(items.length).padStart(2, '0')}</span>
      </div>

      <ul className={`mt-4 grid ${id === 'tools' ? 'gap-x-6 sm:grid-cols-2' : ''}`}>
        {items.map((skill) => (
          <li key={skill.name} className="border-t border-white/10 py-3.5 first:border-t-0 first:pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h4 className="text-[13px] font-medium text-slate-100">{skill.name}</h4>
              <span className="font-mono text-[9px] uppercase tracking-[.08em] text-[#C776FF]">{skill.level}</span>
            </div>
            <p className="mb-0 mt-1.5 text-xs leading-5 text-slate-400">{skill.desc}</p>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="portfolio-section relative scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#C776FF]">02 / Toolkit</p>
            <h2 className="text-3xl font-semibold tracking-[-.045em] text-white md:text-4xl">
              Skills<span className="text-[#C776FF]">.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-md text-sm leading-6 text-slate-400">
            A practical toolkit for building, shipping, and improving full stack web products.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <SkillGroup
              key={group.id}
              group={group}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

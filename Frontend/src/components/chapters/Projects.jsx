import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../../data/portfolio';

function ProjectCard({ project, index, prefersReducedMotion }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : index * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
      className="portfolio-surface overflow-hidden rounded-lg border border-white/15"
    >
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(320px,.82fr)]">
        <div className="flex flex-col p-5 md:p-7 lg:p-8">
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[10px] font-mono uppercase tracking-[.08em]">
            <span className="text-[#C776FF]">{project.category}</span>
            <span className="text-slate-600" aria-hidden="true">/</span>
            <span className="text-slate-500">{project.year}</span>
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              {project.status}
            </span>
          </div>

          <h3 className="text-2xl font-semibold tracking-[-.04em] text-white md:text-3xl">{project.title}</h3>
          <p className="mb-5 mt-2 text-sm leading-6 text-slate-300">{project.tagline}</p>

          {project.impact && (
            <div className="mb-5 border-l-2 border-[#740DF6] pl-4">
              <p className="mb-1 font-mono text-[9px] uppercase tracking-[.1em] text-[#C776FF]">Engineering impact</p>
              <p className="m-0 text-xs leading-5 text-slate-300">{project.impact}</p>
            </div>
          )}

          <div className="mb-5 flex flex-wrap gap-1.5">
            {project.tech.map((technology) => (
              <span key={technology} className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[9px] text-slate-300">
                {technology}
              </span>
            ))}
          </div>

          <details className="group border-t border-white/10 py-3">
            <summary className="flex min-h-8 cursor-pointer list-none items-center justify-between gap-3 text-xs font-medium text-slate-300 outline-none transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-neon-violet [&::-webkit-details-marker]:hidden">
              Project details <ChevronDown size={15} className="shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="space-y-4 pb-2 pt-3">
              <div>
                <h4 className="mb-1 font-mono text-[9px] uppercase tracking-[.1em] text-slate-500">Problem</h4>
                <p className="m-0 text-xs leading-5 text-slate-300">{project.problem}</p>
              </div>
              <div>
                <h4 className="mb-1 font-mono text-[9px] uppercase tracking-[.1em] text-slate-500">Approach</h4>
                <p className="m-0 text-xs leading-5 text-slate-300">{project.solution}</p>
              </div>
              <div>
                <h4 className="mb-1 font-mono text-[9px] uppercase tracking-[.1em] text-slate-500">My contribution</h4>
                <p className="m-0 text-xs leading-5 text-slate-300">{project.myContribution}</p>
              </div>
              <ul className="space-y-2 pl-4 text-xs leading-5 text-slate-300 marker:text-[#C776FF]">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
          </details>

          <div className="mt-auto flex flex-wrap gap-2 border-t border-white/10 pt-4">
            {project.demo && project.demo !== '#' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-primary inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 text-xs font-medium text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-violet"
              >
                Live project <ExternalLink size={13} aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/20 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-neon-violet/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-violet"
              >
                <FaGithub size={14} aria-hidden="true" /> Source code <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="portfolio-media relative min-h-56 overflow-hidden border-t border-white/10 lg:min-h-full lg:border-l lg:border-t-0">
          {!imageFailed && project.image ? (
            <img
              src={project.image}
              alt={`${project.title} project screenshot`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain p-3"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="portfolio-surface absolute inset-0 grid place-items-center p-8 text-center">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[.14em] text-[#C776FF]">Selected project</span>
                <p className="mb-0 mt-3 text-2xl font-semibold tracking-tight text-white">{project.title}</p>
              </div>
            </div>
          )}
          <span className="portfolio-media-label absolute bottom-3 right-3 rounded px-2 py-1 font-mono text-[9px] text-slate-300">
            {String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="portfolio-section relative scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#C776FF]">03 / Selected work</p>
            <h2 className="text-3xl font-semibold tracking-[-.045em] text-white md:text-4xl">
              Projects<span className="text-[#C776FF]">.</span>
            </h2>
          </div>
          <p className="mb-1 max-w-md text-sm leading-6 text-slate-400">
            A closer look at the products, decisions, and engineering behind the work.
          </p>
        </motion.div>

        <div className="space-y-5">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

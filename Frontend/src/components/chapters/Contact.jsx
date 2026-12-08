import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import axios from 'axios';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolio';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(200),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
});

const socialLinks = [
  { label: 'GitHub', handle: '@zeel1409', href: personalInfo.github, Icon: FaGithub, external: true },
  { label: 'LinkedIn', handle: 'in/zeel-kadiya', href: personalInfo.linkedin, Icon: FaLinkedinIn, external: true },
  { label: 'Email', handle: personalInfo.email, href: `mailto:${personalInfo.email}`, Icon: Mail, external: false },
];

const inputClass = 'portfolio-input w-full rounded-lg border border-white/15 px-3.5 py-3 text-sm text-slate-100 placeholder:text-slate-600 outline-none transition-colors focus:border-neon-violet focus:ring-2 focus:ring-neon-violet/20';

function FormField({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium text-slate-300">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mb-0 mt-1.5 text-xs text-rose-300" role="alert">{error.message}</p>}
    </div>
  );
}

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const prefersReducedMotion = useReducedMotion();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/contact`, data);
      setSubmitStatus('success');
      setErrorMessage('');
      reset();
      window.setTimeout(() => setSubmitStatus(null), 6000);
    } catch (error) {
      const message = error.response?.data?.message || (error.code === 'ERR_NETWORK'
        ? 'Cannot reach the backend. Please try again later or email me directly.'
        : 'Something went wrong. Please try again or email me directly.');
      setErrorMessage(message);
      setSubmitStatus('error');
      window.setTimeout(() => {
        setSubmitStatus(null);
        setErrorMessage('');
      }, 6000);
    }
  };

  const reveal = prefersReducedMotion
    ? {}
    : { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.45 } };

  return (
    <section id="contact" className="portfolio-section relative scroll-mt-24 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div {...reveal} className="mb-10">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[.14em] text-[#C776FF]">05 / Open channel</p>
          <h2 className="text-3xl font-semibold tracking-[-.045em] text-white md:text-4xl">
            Let’s talk<span className="text-[#C776FF]">.</span>
          </h2>
        </motion.div>

        <div className="grid items-start gap-6 lg:grid-cols-[.78fr_1.22fr] lg:gap-10">
          <motion.div {...reveal} className="portfolio-surface rounded-lg border border-white/15 p-5 md:p-7">
            <h3 className="max-w-sm text-2xl font-medium leading-snug tracking-[-.035em] text-white">
              Have a project, opportunity, or question?
            </h3>
            <p className="mb-0 mt-3 max-w-md text-sm leading-6 text-slate-400">
              I’d be glad to hear what you’re working on. Send a note and I’ll get back to you as soon as I can.
            </p>

            <div className="my-6 flex items-center gap-2 text-xs text-slate-400">
              <MapPin size={14} className="text-[#C776FF]" aria-hidden="true" />
              {personalInfo.location}
            </div>

            <div className="space-y-2 border-t border-white/15 pt-4">
              {socialLinks.map(({ label, handle, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex min-h-14 items-center gap-3 rounded-lg px-2 transition-colors hover:bg-white/[.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-neon-violet"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/15 text-slate-300 transition-colors group-hover:border-neon-violet/50 group-hover:text-[#C776FF]">
                    <Icon size={16} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-slate-200">{label}</span>
                    <span className="mt-0.5 block truncate text-[11px] text-slate-500">{handle}</span>
                  </span>
                  <ArrowUpRight size={14} className="text-slate-600 transition-colors group-hover:text-[#C776FF]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal} className="portfolio-surface rounded-lg border border-white/15 p-5 md:p-7">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="m-0 text-base font-semibold text-white">Send a message</h3>
                <p className="mb-0 mt-1 text-xs text-slate-500">All fields are required.</p>
              </div>
              <span className="font-mono text-[10px] text-slate-500">REPLY VIA EMAIL</span>
            </div>

            <AnimatePresence mode="wait">
              {submitStatus === 'success' && (
                <motion.div
                  key="success"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-5 flex items-start gap-3 rounded-lg border border-emerald-400/25 bg-emerald-400/10 p-3.5"
                  role="status"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-300" aria-hidden="true" />
                  <div><p className="m-0 text-sm font-medium text-emerald-200">Message sent</p><p className="mb-0 mt-1 text-xs text-slate-300">Thanks for reaching out. I’ll be in touch.</p></div>
                </motion.div>
              )}
              {submitStatus === 'error' && (
                <motion.div
                  key="error"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mb-5 flex items-start gap-3 rounded-lg border border-rose-400/25 bg-rose-400/10 p-3.5"
                  role="alert"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-rose-300" aria-hidden="true" />
                  <div><p className="m-0 text-sm font-medium text-rose-200">Message could not be sent</p><p className="mb-0 mt-1 text-xs text-slate-300">{errorMessage}</p></div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="contact-name" label="Your name" error={errors.name}>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={inputClass}
                    {...register('name')}
                  />
                </FormField>
                <FormField id="contact-email" label="Email address" error={errors.email}>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={inputClass}
                    {...register('email')}
                  />
                </FormField>
              </div>

              <FormField id="contact-subject" label="Subject" error={errors.subject}>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={inputClass}
                  {...register('subject')}
                />
              </FormField>

              <FormField id="contact-message" label="Message" error={errors.message}>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="A little context helps me get back to you."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputClass} min-h-32 resize-y`}
                  {...register('message')}
                />
              </FormField>

              <button
                type="submit"
                disabled={isSubmitting}
                className="portfolio-primary inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-violet disabled:cursor-wait disabled:opacity-65"
                id="contact-submit"
              >
                {isSubmitting ? (
                  <><span className={`h-4 w-4 rounded-full border-2 border-white/35 border-t-white ${prefersReducedMotion ? '' : 'animate-spin'}`} aria-hidden="true" /> Sending…</>
                ) : (
                  <>Send message <Send size={14} aria-hidden="true" /></>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useScroll, motion } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 origin-left"
      aria-hidden="true"
      style={{
        scaleX: scrollYProgress,
        background: '#740DF6',
      }}
    />
  );
}

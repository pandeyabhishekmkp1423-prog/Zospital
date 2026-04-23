import { motion } from 'motion/react';

export default function SectionWrapper({ children, className = '', id = '' }) {
  return (
    <section id={id} className={`py-20 md:py-32 px-4 sm:px-6 md:px-12 lg:px-24 overflow-hidden relative mesh-gradient ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto relative z-10"
      >
        {children}
      </motion.div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';

const credentials = [
  {
    index: '01',
    label: 'Experience',
    value: '3.5+ Years',
    detail: 'Professional software & AI engineering experience (per résumé)',
    accent: 'text-terracotta',
  },
  {
    index: '02',
    label: 'Education',
    value: "M.S. Computer Science",
    detail: 'University of North Texas · Graduation: May 2026',
    accent: 'text-mustard',
  },
  {
    index: '03',
    label: 'Specialization',
    value: 'Applied AI Systems',
    detail: 'RAG architectures, LLM agents, & full-stack GenAI workflows',
    accent: 'text-sage',
  },
  {
    index: '04',
    label: 'Direction',
    value: 'Forward Deployed Focus',
    detail: 'Bridging customer workflows with resilient AI deployment',
    accent: 'text-terracotta',
  },
];

export default function CredentialsStrip() {
  return (
    <section
      aria-label="Professional credentials"
      className="bg-walnut border-y border-ivory/12 py-8 sm:py-10"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-ivory/12">
          {credentials.map((item, idx) => (
            <motion.div
              key={item.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-taupe">
                  {item.label}
                </span>
                <span className={`text-xs font-mono ${item.accent}`}>{item.index}</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ivory tracking-tight">
                {item.value}
              </h2>
              <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

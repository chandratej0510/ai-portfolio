'use client';

import { motion } from 'framer-motion';
import {
  Compass,
  DraftingCompass,
  Hammer,
  PlugZap,
  Gauge,
  Rocket,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';

const lifecycleStages = [
  {
    step: '01',
    name: 'Discover',
    icon: Compass,
    responsibility: 'Understand stakeholder requirements and operational bottlenecks.',
  },
  {
    step: '02',
    name: 'Architect',
    icon: DraftingCompass,
    responsibility: 'Translate business requirements into technical system designs.',
  },
  {
    step: '03',
    name: 'Build',
    icon: Hammer,
    responsibility: 'Implement AI workflows, retrieval pipelines, APIs, and integrations.',
  },
  {
    step: '04',
    name: 'Integrate',
    icon: PlugZap,
    responsibility: 'Connect AI capabilities with existing business applications.',
  },
  {
    step: '05',
    name: 'Evaluate',
    icon: Gauge,
    responsibility: 'Measure reliability, accuracy, latency, and business value.',
  },
  {
    step: '06',
    name: 'Deploy',
    icon: Rocket,
    responsibility: 'Deliver maintainable solutions into appropriate environments.',
  },
  {
    step: '07',
    name: 'Iterate',
    icon: RefreshCw,
    responsibility: 'Improve systems through feedback, monitoring, and evaluation.',
  },
];

export default function FdeLifecycle() {
  return (
    <section
      id="fde-lifecycle"
      className="bg-walnut py-16 sm:py-20 border-b border-ivory/12"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-ivory/12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-mustard block">
              Engineering Approach · Forward Deployed Methodology
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              From Business Problem to Deployed System
            </h2>
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
              How I approach applied AI delivery—treating model selection as one piece of a full integration, evaluation, and deployment lifecycle.
            </p>
          </div>
          <p className="font-hand text-2xl text-sage shrink-0">
            Because production does not care about your demo.
          </p>
        </div>

        {/* Horizontal 7-Stage Lifecycle */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3.5">
          {lifecycleStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.li
                key={stage.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="relative bg-espresso rounded-xl p-4 border border-ivory/12 hover:border-terracotta/50 transition-colors flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-mustard">
                      {stage.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-walnut border border-ivory/12 flex items-center justify-center text-terracotta">
                      <Icon size={16} aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-ivory flex items-center gap-1.5">
                    <span>{stage.name}</span>
                    {idx < lifecycleStages.length - 1 && (
                      <ArrowRight
                        size={13}
                        className="text-taupe hidden xl:inline shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </h3>
                </div>
                <p className="text-xs text-ivory/78 leading-relaxed">
                  {stage.responsibility}
                </p>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Award, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';

const milestones = [
  {
    stage: 'Stage 01',
    title: 'Retrieval & Agentic Systems',
    status: 'Implemented Capability',
    description:
      'Hybrid retrieval, semantic embeddings, context engineering, multi-step orchestration, and tool integration.',
    icon: Layers,
    state: 'implemented',
  },
  {
    stage: 'Stage 02',
    title: 'Enterprise AI & Cloud Architecture',
    status: 'Active Expansion',
    description:
      'Google Cloud, Vertex AI, agent deployment, enterprise integrations, and identity and access management.',
    icon: Compass,
    state: 'active',
  },
  {
    stage: 'Stage 03',
    title: 'Reliability & Evaluation',
    status: 'Active Practice',
    description:
      'Evaluation-driven development, groundedness, failure recovery, observability, guardrails, and inference optimization.',
    icon: ShieldCheck,
    state: 'active',
  },
  {
    stage: 'Stage 04',
    title: 'Professional Certification',
    status: 'Certification preparation in progress',
    description:
      'Google Cloud Professional Agentic Architect — formalizing cloud-native multi-agent architecture and governance patterns.',
    icon: Award,
    state: 'upcoming',
  },
];

export default function FdeLoadingSection() {
  return (
    <section
      id="engineering-evolution"
      className="bg-espresso py-20 sm:py-24 border-b border-ivory/10 relative overflow-hidden"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-5 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-walnut border border-sage/35">
              <span
                className="w-2 h-2 rounded-full bg-sage motion-safe:animate-pulse"
                aria-hidden="true"
              />
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-sage">
                Engineering Evolution
              </span>
            </div>

            <div className="space-y-3">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ivory tracking-tight">
                The Deployment Journey.
              </h2>
              <p className="font-serif italic text-xl sm:text-2xl text-mustard">
                Building systems. Expanding capabilities.
              </p>
            </div>

            <div className="editorial-card-dark rounded-xl p-5 sm:p-6 space-y-4">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-taupe block mb-1">
                  Active Certification Track
                </span>
                <h3 className="font-serif text-xl font-semibold text-ivory">
                  Google Cloud Professional Agentic Architect
                </h3>
              </div>

              <div className="pt-3 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-sage">
                  Status: Certification preparation in progress.
                </span>
              </div>
            </div>

            {/* Segmented Milestone Track (Qualitative) */}
            <div className="space-y-2.5" aria-label="Engineering capability roadmap stages">
              <div className="flex items-center justify-between text-xs font-mono text-taupe">
                <span>Capability &amp; Certification Track</span>
                <span className="text-sage">Continuous Evolution</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <div className="h-2 rounded-full bg-sage" title="Stage 01: Implemented capability" />
                <div className="h-2 rounded-full bg-sage/75" title="Stage 02: Active expansion" />
                <div className="h-2 rounded-full bg-sage/55" title="Stage 03: Active practice" />
                <div className="h-2 rounded-full bg-ivory/15 border border-sage/35" title="Stage 04: Certification preparation in progress" />
              </div>
            </div>

            {/* Humorous Editorial Quote */}
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-walnut/90 border border-mustard/30">
              <Sparkles size={16} className="text-mustard shrink-0" aria-hidden="true" />
              <p className="font-hand text-2xl text-mustard leading-none">
                &ldquo;The engineer is operational. The upgrade is in progress.&rdquo;
              </p>
            </div>
          </motion.div>

          {/* Right Milestone Roadmap */}
          <div className="min-w-0 lg:col-span-7 space-y-4">
            {milestones.map((item, idx) => {
              const Icon = item.icon;
              const isImplemented = item.state === 'implemented';
              const isActive = item.state === 'active';

              return (
                <motion.div
                  key={item.stage}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="editorial-card-dark rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start gap-4 hover:border-sage/40 transition-colors"
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 border ${
                      isImplemented
                        ? 'bg-sage/20 border-sage/50 text-sage'
                        : isActive
                        ? 'bg-sage/12 border-sage/35 text-sage'
                        : 'bg-ivory/5 border-ivory/15 text-mustard'
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>

                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-mono uppercase tracking-[0.16em] text-taupe">
                        {item.stage}
                      </span>
                      <span
                        className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
                          isImplemented
                            ? 'bg-sage/20 text-sage border-sage/40'
                            : isActive
                            ? 'bg-sage/10 text-sage border-sage/30'
                            : 'bg-mustard/10 text-mustard border-mustard/30'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-ivory">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ivory/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

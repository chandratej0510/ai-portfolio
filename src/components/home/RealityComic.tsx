'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, Coffee } from 'lucide-react';

const engineerSteps = [
  {
    step: 'Ingest the data.',
    note: 'Normalize PDFs, messy schemas, permissions, and stale records.',
  },
  {
    step: 'Build the pipeline.',
    note: 'Chunking strategies, hybrid indexing, and deterministic metadata.',
  },
  {
    step: 'Create the agent.',
    note: 'Tool contracts, structured outputs, and bounded reasoning loops.',
  },
  {
    step: 'Integrate the systems.',
    note: 'Auth boundaries, APIs, UI feedback, and legacy connectors.',
  },
  {
    step: 'Handle failures.',
    note: 'Fallbacks, rate limits, citation verification, and edge cases.',
  },
  {
    step: 'Deploy to production.',
    note: 'Containers, observability, latency budgets, and real users.',
  },
];

export default function RealityComic() {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section
      id="reality"
      className="ivory-sheet py-20 sm:py-24 border-b border-espresso/15 relative overflow-hidden"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-espresso/15">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-terracotta-ink">
              <span>Editorial Satire</span>
              <span aria-hidden="true">·</span>
              <span>Field Dispatch</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-espresso tracking-tight">
              The Reality of Building AI
            </h2>
          </div>
          <p className="font-hand text-2xl sm:text-3xl text-espresso-ink md:text-right">
            Every “quick demo” has a six-layer architecture underneath.
          </p>
        </div>

        {/* Two-Panel Editorial Comic Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Panel 1: The Client */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-5 editorial-card-ivory rounded-2xl p-5 sm:p-7 flex flex-col justify-between relative"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-espresso-ink">
                Panel I · The Kickoff Call
              </span>
              <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-mustard/40 text-espresso border border-espresso/15">
                Client
              </span>
            </div>

            {/* Speech Quote */}
            <blockquote className="mb-5 bg-white/75 border border-espresso/20 rounded-xl p-4 sm:p-5 relative shadow-xs">
              <p className="font-serif italic text-xl sm:text-2xl text-espresso leading-snug">
                &ldquo;It&rsquo;s just a small AI integration...&rdquo;
              </p>
            </blockquote>

            {/* Illustration */}
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-espresso/20 bg-[#FAF4E8]">
              <Image
                src="/illustrations/comic-client.jpg"
                alt="Editorial ink illustration of a smiling stakeholder holding a coffee cup and gesturing that the AI request is small"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            {/* Margin Annotation */}
            <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-espresso/10">
              <span className="font-hand text-xl text-terracotta-ink">
                *Narrator: It was not small.
              </span>
              <Coffee size={16} className="text-espresso-ink shrink-0" aria-hidden="true" />
            </div>
          </motion.article>

          {/* Panel 2: The Engineer */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="min-w-0 lg:col-span-7 editorial-card-ivory rounded-2xl p-5 sm:p-7 flex flex-col justify-between relative"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-espresso-ink">
                Panel II · What Actually Ships It
              </span>
              <span className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-sage/55 text-espresso border border-espresso/15">
                Engineer
              </span>
            </div>

            <div className="grid md:grid-cols-12 gap-6 items-center flex-1">
              {/* Illustration */}
              <div className="md:col-span-6 relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-espresso/20 bg-[#FAF4E8]">
                <Image
                  src="/illustrations/comic-engineer.jpg"
                  alt="Editorial ink illustration of an engineer calmly working on a laptop surrounded by data pipelines, server racks, and an espresso pot"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover"
                />
              </div>

              {/* 6-step engineering checklist */}
              <div className="md:col-span-6 space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-wider text-espresso-ink mb-2">
                  Select a step to inspect the reality:
                </p>
                <ol className="space-y-2">
                  {engineerSteps.map((item, idx) => {
                    const isActive = activeStep === idx;
                    return (
                      <li key={item.step}>
                        <button
                          type="button"
                          onClick={() => setActiveStep(idx)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-start gap-2.5 cursor-pointer ${
                            isActive
                              ? 'bg-espresso text-ivory border-espresso shadow-sm'
                              : 'bg-white/60 text-espresso border-espresso/15 hover:bg-white/90'
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-[11px] font-mono ${
                              isActive
                                ? 'bg-sage text-espresso font-bold'
                                : 'bg-sage/45 text-espresso'
                            }`}
                          >
                            <Check size={12} aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <span className="font-medium text-sm block leading-snug">
                              {item.step}
                            </span>
                            {isActive && (
                              <span className="text-xs text-ivory/80 block mt-1 leading-relaxed">
                                {item.note}
                              </span>
                            )}
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Final Handwritten Punchline */}
            <div className="mt-6 pt-4 border-t border-espresso/15 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-mono text-espresso-ink">
                6 production layers · 1 &ldquo;small&rdquo; request
              </span>
              <div className="relative inline-block">
                <p className="font-hand text-2xl sm:text-3xl font-semibold text-cherry">
                  &ldquo;...small, right?&rdquo;
                </p>
                <svg
                  className="w-full h-2 text-terracotta-ink/70"
                  viewBox="0 0 180 10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7C45 2 120 2 178 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

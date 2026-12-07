'use client';

import { motion } from 'framer-motion';
import { Compass, FlaskConical, GitBranch, Award } from 'lucide-react';

const ledgerItems = [
  {
    id: 'legal-copilot',
    title: 'Legal Contract Copilot',
    classification: 'Prototype',
    summary:
      'Auditable hybrid RAG prototype (FAISS + BM25 via RRF) with click-to-scroll citations, dual local/cloud inference fallback, and simulated cloud connectors.',
    icon: FlaskConical,
    badgeClass: 'bg-sage/20 text-sage border-sage/40',
  },
  {
    id: 'resume-screener',
    title: 'AI Resume Screener',
    classification: 'Prototype',
    summary:
      'Semantic resume-to-job matching prototype pairing Angular 18 uploads with FastAPI, pypdf parsing, and Sentence-Transformers cosine similarity.',
    icon: FlaskConical,
    badgeClass: 'bg-sage/20 text-sage border-sage/40',
  },
  {
    id: 'career-os',
    title: 'AI Career Intelligence Platform',
    classification: 'Prototype',
    summary:
      'Angular 19 application tracking workspace paired with a FastAPI NLP engine for skill gap extraction and role archetype classification.',
    icon: FlaskConical,
    badgeClass: 'bg-sage/20 text-sage border-sage/40',
  },
  {
    id: 'gas-station-os',
    title: 'AI Gas Station Operating System',
    classification: 'Proposed Concept',
    summary:
      'Proposed architectural concept for forecourt inventory telemetry, POS exception triage, and human-approved restocking workflows.',
    icon: Compass,
    badgeClass: 'bg-mustard/15 text-mustard border-mustard/40',
  },
  {
    id: 'gcp-agentic-architect',
    title: 'Google Cloud Professional Agentic Architect',
    classification: 'Certification Preparation in Progress',
    summary:
      'Ongoing certification study and architecture practice toward Forward Deployed Engineering readiness.',
    icon: Award,
    badgeClass: 'bg-terracotta/20 text-terracotta border-terracotta/45',
  },
];

export default function CurrentlyBuilding() {
  return (
    <section
      id="roadmap"
      className="bg-walnut py-20 sm:py-24 border-b border-ivory/12"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-ivory/12">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-sage flex items-center gap-2">
              <GitBranch size={14} aria-hidden="true" />
              <span>Status Ledger</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              Prototypes, Concepts &amp; Current Focus
            </h2>
          </div>
          <p className="text-sm sm:text-base text-taupe max-w-md">
            An honest index distinguishing working prototypes, proposed architectural concepts, and active study.
          </p>
        </div>

        <div className="space-y-4">
          {ledgerItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="bg-espresso rounded-xl p-5 sm:p-6 border border-ivory/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-ivory/25 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-walnut border border-ivory/15 text-mustard shrink-0 mt-0.5">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl font-semibold text-ivory">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ivory/75 leading-relaxed max-w-2xl">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <span
                  className={`shrink-0 self-start sm:self-center px-3 py-1 text-xs font-mono rounded-full border ${item.badgeClass}`}
                >
                  {item.classification}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

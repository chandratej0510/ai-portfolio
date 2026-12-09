'use client';

import { motion } from 'framer-motion';
import { Compass, FlaskConical, GitBranch, Award } from 'lucide-react';

const ledgerItems = [
  {
    id: 'legal-copilot',
    title: 'Legal Contract Copilot — Auditable Document Intelligence',
    classification: 'Functional Prototype',
    summary:
      'Hybrid RAG prototype (FAISS + BM25Okapi via RRF k=60) with paragraph-level citation navigation, structured clause comparison, and a reproducible synthetic evaluation harness.',
    icon: FlaskConical,
    badgeClass: 'bg-sage/20 text-sage border-sage/40',
  },
  {
    id: 'gas-station-os',
    title: 'AI Gas Station Operating System',
    classification: 'System Design Blueprint',
    summary:
      'Architectural blueprint unifying forecourt inventory telemetry, POS exception triage, and human-in-the-loop approval gates for retail fuel operations.',
    icon: Compass,
    badgeClass: 'bg-mustard/15 text-mustard border-mustard/40',
  },
  {
    id: 'career-os',
    title: 'AI Career Intelligence Platform',
    classification: 'Functional Prototype',
    summary:
      'Angular 19 Kanban tracking dashboard paired with a FastAPI NLP engine for skill-gap extraction and role archetype matching.',
    icon: FlaskConical,
    badgeClass: 'bg-sage/20 text-sage border-sage/40',
  },
  {
    id: 'resume-screener',
    title: 'AI Resume Screener',
    classification: 'Functional Prototype',
    summary:
      'Batch PDF ranking system pairing Angular 18 uploads with FastAPI, pypdf, and sentence-level all-MiniLM-L6-v2 cosine scoring.',
    icon: FlaskConical,
    badgeClass: 'bg-sage/20 text-sage border-sage/40',
  },
  {
    id: 'gcp-agentic-architect',
    title: 'Google Cloud Professional Agentic Architect',
    classification: 'Certification Preparation in Progress',
    summary:
      'Continuous cloud-native agent architecture, Vertex AI deployment, IAM boundary, and evaluation-driven reliability practice.',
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
              <span>Engineering Ledger</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              System Maturity &amp; Active Focus
            </h2>
          </div>
          <p className="font-hand text-xl sm:text-2xl text-mustard md:text-right">
            &ldquo;The model is intelligent. The integration still needs work.&rdquo;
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

'use client';

import { useState } from 'react';
import {
  FileText,
  Cpu,
  Database,
  LayoutTemplate,
  ArrowRight,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

const pipelines = [
  {
    id: 'legal-copilot',
    label: 'Legal Contract Copilot (Functional Prototype)',
    nodes: [
      {
        title: 'Ingestion & Chunking',
        sub: 'PyPDFLoader + Splitter (500/50)',
        icon: FileText,
        accent: 'border-ivory/25 text-ivory',
      },
      {
        title: 'Dual Index Store',
        sub: 'FAISS IndexFlatL2 + SQLite BM25',
        icon: Database,
        accent: 'border-terracotta/50 text-terracotta',
      },
      {
        title: 'RRF & Reranker',
        sub: 'RRF (k=60) + CrossEncoder / LLM',
        icon: Cpu,
        accent: 'border-mustard/50 text-mustard',
      },
      {
        title: 'Citation Grounding',
        sub: 'Next.js 16 DocumentReader',
        icon: LayoutTemplate,
        accent: 'border-sage/50 text-sage',
      },
    ],
  },
  {
    id: 'gas-station-os',
    label: 'AI Gas Station OS (System Design Blueprint)',
    nodes: [
      {
        title: 'Forecourt Telemetry',
        sub: 'POS, Tank & Pump Signals',
        icon: Gauge,
        accent: 'border-ivory/25 text-ivory',
      },
      {
        title: 'Operations Graph',
        sub: 'Deterministic Rules + Inventory',
        icon: Database,
        accent: 'border-terracotta/50 text-terracotta',
      },
      {
        title: 'Triage Copilot',
        sub: 'SOP Retrieval & Restock Drafts',
        icon: Cpu,
        accent: 'border-mustard/50 text-mustard',
      },
      {
        title: 'Human Approval Gate',
        sub: 'Shift & Margin Guardrails',
        icon: ShieldCheck,
        accent: 'border-sage/50 text-sage',
      },
    ],
  },
  {
    id: 'resume-screener',
    label: 'AI Resume Screener (Functional Prototype)',
    nodes: [
      {
        title: 'Multipart Upload',
        sub: 'Angular 18 Drag & Drop',
        icon: LayoutTemplate,
        accent: 'border-ivory/25 text-ivory',
      },
      {
        title: 'pypdf + Signal Filter',
        sub: '5–35 Word Technical Sentences',
        icon: FileText,
        accent: 'border-terracotta/50 text-terracotta',
      },
      {
        title: 'Embedding Engine',
        sub: 'FastAPI + all-MiniLM-L6-v2',
        icon: Cpu,
        accent: 'border-mustard/50 text-mustard',
      },
      {
        title: 'Top-5 Cosine Mean',
        sub: 'Ranked Output + Highlights',
        icon: Database,
        accent: 'border-sage/50 text-sage',
      },
    ],
  },
];

export default function ArchitectureGallery() {
  const [selectedId, setSelectedId] = useState(pipelines[0].id);
  const current = pipelines.find((p) => p.id === selectedId) ?? pipelines[0];

  return (
    <section
      id="architecture"
      className="bg-walnut py-20 sm:py-24 border-b border-ivory/12"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-ivory/12">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta block">
              System Blueprints
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              Architecture Gallery
            </h2>
            <p className="text-ivory/75 text-base sm:text-lg leading-relaxed">
              End-to-end data flow across implemented systems and architectural design blueprints.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Architecture blueprints">
            {pipelines.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === selectedId}
                onClick={() => setSelectedId(p.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-mono transition-colors border cursor-pointer ${
                  p.id === selectedId
                    ? 'bg-terracotta text-espresso border-terracotta font-semibold'
                    : 'bg-espresso text-ivory/80 border-ivory/15 hover:border-ivory/35'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-espresso border border-ivory/15 rounded-2xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-ivory">
              {current.label}
            </h3>
            <span className="text-xs font-mono text-taupe">
              4-Stage Request &amp; Data Flow
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {current.nodes.map((node, idx) => {
              const Icon = node.icon;
              return (
                <div key={node.title} className="relative flex flex-col">
                  <div className="bg-walnut rounded-xl border border-ivory/15 p-5 flex-1 flex flex-col items-start gap-4">
                    <div className="flex items-center justify-between w-full">
                      <div
                        className={`w-11 h-11 rounded-lg bg-espresso border flex items-center justify-center ${node.accent}`}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono text-taupe">0{idx + 1}</span>
                    </div>

                    <div>
                      <h4 className="font-serif text-lg font-semibold text-ivory">
                        {node.title}
                      </h4>
                      <p className="text-xs font-mono text-taupe mt-1 leading-relaxed">
                        {node.sub}
                      </p>
                    </div>
                  </div>

                  {idx < current.nodes.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden md:flex items-center justify-center absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-espresso border border-ivory/20 text-mustard"
                    >
                      <ArrowRight size={13} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

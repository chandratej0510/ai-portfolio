'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Bot, Cpu, Network, Terminal } from 'lucide-react';

const systems = [
  {
    id: 'rag',
    title: 'Hybrid RAG Pipeline',
    icon: Database,
    status: 'Prototype Architecture',
    description:
      'Combines dense semantic retrieval (FAISS) with lexical BM25 matching via Reciprocal Rank Fusion and cross-encoder reranking for grounded document answers.',
    specs: [
      { label: 'Retrieval', value: 'FAISS + BM25 (RRF)' },
      { label: 'Reranking', value: 'Cross-Encoder / LLM' },
      { label: 'Grounding', value: 'Paragraph Citations' },
    ],
    trace: [
      { tag: 'INGEST', text: 'Sectional parser isolates clauses and stores chunks in SQLite.' },
      { tag: 'INDEX', text: 'Builds dense FAISS vectors alongside sparse BM25 lexical index.' },
      { tag: 'FUSE', text: 'Merges exact keyword hits and semantic matches via RRF.' },
      { tag: 'GROUND', text: 'Maps output claims back to exact source paragraph coordinates.' },
    ],
  },
  {
    id: 'agents',
    title: 'Agentic Orchestration',
    icon: Bot,
    status: 'Applied Pattern',
    description:
      'State-machine multi-agent coordination using LangGraph and structured tool contracts with explicit validation and fallback paths.',
    specs: [
      { label: 'Framework', value: 'LangGraph / LangChain' },
      { label: 'Control Flow', value: 'Stateful Graph' },
      { label: 'Resilience', value: 'Bounded Retries' },
    ],
    trace: [
      { tag: 'PLAN', text: 'Supervisor node routes incoming task to specialized tool nodes.' },
      { tag: 'TOOL', text: 'Executes schema-validated query against external data source.' },
      { tag: 'VERIFY', text: 'Checks output constraints before committing downstream state.' },
      { tag: 'FALLBACK', text: 'Routes ambiguous or failed branches to deterministic recovery.' },
    ],
  },
  {
    id: 'inference',
    title: 'Pluggable Inference Layer',
    icon: Cpu,
    status: 'Prototype Architecture',
    description:
      'FastAPI microservices supporting dual local PyTorch execution and cloud OpenAI APIs with automatic runtime fallback under memory limits.',
    specs: [
      { label: 'API Layer', value: 'FastAPI + Pydantic' },
      { label: 'Local Mode', value: 'Sentence-Transformers' },
      { label: 'Cloud Mode', value: 'OpenAI API Fallback' },
    ],
    trace: [
      { tag: 'BOOT', text: 'Inspects available local runtime dependencies and memory budget.' },
      { tag: 'SELECT', text: 'Chooses local PyTorch embeddings or serverless API provider.' },
      { tag: 'SERVE', text: 'Exposes typed REST endpoints for Angular and Next.js clients.' },
      { tag: 'GUARD', text: 'Catches quota/timeout errors and switches strategy cleanly.' },
    ],
  },
  {
    id: 'vector',
    title: 'Semantic Candidate Matching',
    icon: Network,
    status: 'Prototype Architecture',
    description:
      'Transforms unstructured PDF resumes and job descriptions into dense embeddings for cosine-similarity ranking without brittle keyword filters.',
    specs: [
      { label: 'Model', value: 'all-MiniLM-L6-v2' },
      { label: 'Similarity', value: 'Cosine Distance' },
      { label: 'Parser', value: 'pypdf Extraction' },
    ],
    trace: [
      { tag: 'PARSE', text: 'Extracts normalized text streams from uploaded PDF documents.' },
      { tag: 'ENCODE', text: 'Generates dense semantic vectors for JD and candidate profiles.' },
      { tag: 'SCORE', text: 'Computes pairwise cosine similarity via scikit-learn.' },
      { tag: 'RANK', text: 'Returns ordered match breakdown to the Angular dashboard.' },
    ],
  },
];

export default function AISystemsDashboard() {
  const [activeSystem, setActiveSystem] = useState(systems[0].id);
  const current = systems.find((s) => s.id === activeSystem) ?? systems[0];
  const CurrentIcon = current.icon;

  return (
    <section id="ai-systems" className="bg-walnut py-20 sm:py-24 border-b border-ivory/12">
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-ivory/12">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-mustard block">
              Architecture Inspector
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              AI Systems Control Center
            </h2>
            <p className="text-ivory/75 text-base sm:text-lg leading-relaxed">
              Interactive architectural breakdown of the retrieval, agentic, and inference patterns used across my builds.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-espresso border border-ivory/15 w-fit">
            <span className="w-2 h-2 rounded-full bg-sage" aria-hidden="true" />
            <span className="text-xs font-mono text-ivory/85">
              Illustrative Architecture Walkthrough
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Selector */}
          <div className="min-w-0 lg:col-span-4 space-y-3" role="tablist" aria-label="AI System Modules">
            {systems.map((sys) => {
              const Icon = sys.icon;
              const isSelected = sys.id === activeSystem;
              return (
                <button
                  key={sys.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveSystem(sys.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? 'bg-espresso border-terracotta shadow-md'
                      : 'bg-espresso/50 border-ivory/10 hover:border-ivory/25 hover:bg-espresso/80'
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-lg border shrink-0 ${
                      isSelected
                        ? 'bg-terracotta/15 border-terracotta/50 text-terracotta'
                        : 'bg-walnut border-ivory/12 text-taupe'
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-medium text-ivory leading-snug">
                      {sys.title}
                    </h3>
                    <span className="text-xs font-mono text-taupe block mt-1">
                      {sys.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Architectural Panel */}
          <div className="min-w-0 lg:col-span-8 bg-espresso rounded-2xl border border-ivory/15 p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-walnut border border-ivory/15 text-terracotta shrink-0">
                    <CurrentIcon size={22} aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-sage">
                      {current.status}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory">
                      {current.title}
                    </h3>
                    <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
                      {current.description}
                    </p>
                  </div>
                </div>

                {/* Verified Architectural Specs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {current.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="bg-walnut/85 rounded-xl p-4 border border-ivory/12"
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-taupe mb-1">
                        {spec.label}
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-mustard">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Illustrative Execution Trace */}
                <div className="bg-walnut/60 rounded-xl border border-ivory/12 p-4 sm:p-5 font-mono text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-ivory/10 text-taupe">
                    <span className="flex items-center gap-2 min-w-0 break-all">
                      <Terminal size={14} className="text-terracotta shrink-0" aria-hidden="true" />
                      <span>illustrative_pipeline_trace.log</span>
                    </span>
                    <span className="text-[11px] text-sage">Simulated Execution Flow</span>
                  </div>

                  <div className="space-y-2.5">
                    {current.trace.map((line) => (
                      <div key={line.tag} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="text-mustard shrink-0 sm:w-20">[{line.tag}]</span>
                        <span className="text-ivory/85 leading-relaxed min-w-0 break-words">{line.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

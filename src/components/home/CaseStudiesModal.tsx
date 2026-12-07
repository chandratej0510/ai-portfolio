'use client';

import { useEffect, useRef, useState } from 'react';
import {
  X,
  ExternalLink,
  Cpu,
  CheckCircle2,
  Shield,
  Network,
  Server,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

interface CaseStudiesModalProps {
  projectId: string | null;
  onClose: () => void;
}

interface SystemProfileItem {
  label: string;
  value: string;
  sub: string;
}

interface Decision {
  title: string;
  choice: string;
  alternative: string;
  reason: string;
}

interface CaseStudyData {
  title: string;
  subtitle: string;
  classification: 'Prototype' | 'Proposed Concept';
  role: string;
  summary: string;
  github?: string;
  demo?: string;
  techStack: string[];
  systemProfile: SystemProfileItem[];
  asciiFlow: string;
  pipeline: { step: string; desc: string }[];
  decisions: Decision[];
  bottlenecks: { title: string; solution: string }[];
}

const caseStudies: Record<string, CaseStudyData> = {
  'resume-screener': {
    title: 'AI Resume Screener',
    subtitle: 'Semantic Candidate Ranking Platform',
    classification: 'Prototype',
    role: 'Author · Applied AI Prototype',
    summary:
      'A semantic resume ranking prototype designed to look beyond exact ATS keyword matching by encoding job descriptions and candidate resumes into shared dense vectors for cosine similarity ranking.',
    github: 'https://github.com/chandratej0510/ai-resume-screener',
    demo: 'https://ai-resume-screener-red-six.vercel.app/',
    techStack: ['Python', 'FastAPI', 'Sentence-Transformers', 'Angular 18', 'scikit-learn', 'pypdf'],
    systemProfile: [
      { label: 'Stage', value: 'Prototype', sub: 'Open-source repo & Vercel demo' },
      { label: 'Embedding Model', value: 'all-MiniLM-L6-v2', sub: 'Local Sentence-Transformers' },
      { label: 'Scoring Method', value: 'Cosine Similarity', sub: 'scikit-learn vector comparison' },
    ],
    asciiFlow: `[PDF Uploads + JD] ──► [Angular 18 UI] ──► [FastAPI Match Endpoint]
                                                    │
                                                    ▼
                                            [pypdf Parser]
                                                    │
                                                    ▼
                                      [Sentence-Transformer Model]
                                                    │
                                                    ▼
[Ranked Results UI] ◄── [JSON Match Scores] ◄── [Cosine Similarity]`,
    pipeline: [
      {
        step: 'Multipart Upload & Validation',
        desc: 'Candidates PDFs and the target job description are uploaded from the Angular 18 UI to a typed FastAPI endpoint.',
      },
      {
        step: 'PDF Text Extraction',
        desc: 'The parser service extracts raw text streams from uploaded PDF files via pypdf.',
      },
      {
        step: 'Semantic Encoding',
        desc: 'Both the job description and extracted resume text are encoded locally using Sentence-Transformers (all-MiniLM-L6-v2).',
      },
      {
        step: 'Similarity Ranking',
        desc: 'Pairwise cosine similarity is computed with scikit-learn to return ranked candidate match results to the frontend.',
      },
    ],
    decisions: [
      {
        title: 'Local Sentence-Transformers vs. External Embedding APIs',
        choice: 'Local all-MiniLM-L6-v2 inference',
        alternative: 'Per-request cloud embedding API calls',
        reason:
          'Running Sentence-Transformers directly inside the FastAPI service avoids external API keys and per-token billing for prototype evaluation while keeping the architecture self-contained.',
      },
      {
        title: 'Direct Cosine Scoring vs. Managed Vector DB',
        choice: 'In-process scikit-learn cosine similarity',
        alternative: 'Hosted vector database cluster',
        reason:
          'Evaluating a batch of candidate resumes against one job description is a bounded in-memory operation, removing external vector DB provisioning overhead.',
      },
    ],
    bottlenecks: [
      {
        title: 'Variable PDF Layout & Formatting',
        solution:
          'Isolated PDF parsing into a dedicated service module with text normalization so layout artifacts do not distort downstream embedding similarity.',
      },
    ],
  },
  'career-os': {
    title: 'AI Career Intelligence Platform',
    subtitle: 'Application Tracking & NLP Matcher',
    classification: 'Prototype',
    role: 'Author · Full-Stack AI Prototype',
    summary:
      'A prototype career tracking and resume-to-role analysis platform combining an Angular 19 Signals/CDK Kanban frontend with a Python FastAPI NLP backend.',
    github: 'https://github.com/chandratej0510/ai-career-platform',
    demo: 'https://ai-career-platform-pink-nine.vercel.app/',
    techStack: ['Angular 19', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'FastAPI', 'Sentence-Transformers', 'pypdf'],
    systemProfile: [
      { label: 'Stage', value: 'Prototype', sub: 'Microservice repo & Vercel UI' },
      { label: 'Frontend Architecture', value: 'Angular 19 Signals', sub: 'Standalone components & CDK' },
      { label: 'NLP Backend', value: 'FastAPI Service', sub: 'Skill extraction & role matching' },
    ],
    asciiFlow: `[Angular 19 Dashboard + Kanban] ──► [FastAPI ML Backend]
             │                               │
     [Chart.js Analytics]            [pypdf + Ontology Parser]
                                             │
                                             ▼
                                 [Sentence-Transformers Match]`,
    pipeline: [
      {
        step: 'Application Pipeline State',
        desc: 'Angular 19 standalone components and Signals manage interactive Kanban transitions and Chart.js analytics.',
      },
      {
        step: 'Resume & JD Ingestion',
        desc: 'Uploaded PDF resumes are parsed with pypdf and normalized alongside pasted job descriptions.',
      },
      {
        step: 'Skill Extraction & Classification',
        desc: 'Regex ontology matching identifies present and missing technical skills while semantic similarity classifies role archetypes.',
      },
      {
        step: 'Structured Gap Feedback',
        desc: 'Returns match scores and missing keyword signals to guide application tailoring.',
      },
    ],
    decisions: [
      {
        title: 'Angular Signals vs. Heavy Store Boilerplate',
        choice: 'Angular 19 Signals + feature services',
        alternative: 'Full NgRx action/reducer boilerplate',
        reason:
          'Signals keep Kanban interactions and dashboard metrics reactive with minimal ceremony and clean module boundaries.',
      },
      {
        title: 'Decoupled FastAPI NLP Microservice',
        choice: 'Dedicated Python backend for ML inference',
        alternative: 'Browser-side heuristic matching only',
        reason:
          'Separating Python ML dependencies (Sentence-Transformers, pypdf) from the Angular build keeps the frontend lightweight and modular.',
      },
    ],
    bottlenecks: [
      {
        title: 'Unstructured Job Descriptions',
        solution:
          'Paired semantic similarity with structured regex ontology extraction so missing concrete skills are surfaced clearly alongside overall alignment.',
      },
    ],
  },
  'legal-copilot': {
    title: 'Legal Contract Copilot',
    subtitle: 'Auditable Hybrid RAG Prototype',
    classification: 'Prototype',
    role: 'Author · RAG Systems Prototype',
    summary:
      'An auditable document intelligence prototype built to demonstrate grounded citation verification, hybrid FAISS + BM25 search via Reciprocal Rank Fusion, and pluggable local/cloud model fallback.',
    github: 'https://github.com/chandratej0510/enterprise-rag-assistant',
    demo: 'https://enterprise-rag-assistant-gules.vercel.app',
    techStack: ['FastAPI', 'Next.js 16', 'FAISS', 'BM25', 'SQLite', 'OpenAI API', 'Sentence-Transformers', 'Cross-Encoder'],
    systemProfile: [
      { label: 'Stage', value: 'Prototype', sub: 'Includes simulated connectors' },
      { label: 'Retrieval Strategy', value: 'FAISS + BM25 (RRF)', sub: 'Dense + lexical hybrid fusion' },
      { label: 'Inference Strategy', value: 'Pluggable Dual-Mode', sub: 'Local PyTorch / OpenAI fallback' },
    ],
    asciiFlow: `[Contract Ingestion] ──► [SQLite Chunks] ──► [Dual Indexing]
                                                   │
                                    ┌──────────────┴──────────────┐
                                    ▼                             ▼
                              [BM25 Lexical]               [FAISS Dense]
                                    └──────────────┬──────────────┘
                                                   ▼
                                       [Reciprocal Rank Fusion]
                                                   │
                                                   ▼
[Click-to-Scroll Citations] ◄── [Next.js 16] ◄── [Cross-Encoder / LLM]`,
    pipeline: [
      {
        step: 'Sectional Document Parsing',
        desc: 'Extracts contract sections and stores structured document chunks in SQLite.',
      },
      {
        step: 'Dual Indexing (Dense + Lexical)',
        desc: 'Builds both a FAISS vector index for semantic meaning and a BM25 index for exact clause numbers and legal terms.',
      },
      {
        step: 'Reciprocal Rank Fusion & Reranking',
        desc: 'Merges FAISS and BM25 candidates using RRF, then reranks via local Cross-Encoder or OpenAI fallback.',
      },
      {
        step: 'Citation Grounding & Reader Sync',
        desc: 'Maps generated answers back to source paragraphs so clicking a citation scrolls directly to the highlighted passage.',
      },
    ],
    decisions: [
      {
        title: 'Hybrid Search (FAISS + BM25) vs. Dense-Only Search',
        choice: 'Hybrid retrieval merged with RRF',
        alternative: 'Vector-only semantic similarity',
        reason:
          'Contract queries often target exact section identifiers or legal terms where lexical BM25 precision complements semantic retrieval.',
      },
      {
        title: 'Infrastructure-Aware Local/Cloud Fallback',
        choice: 'Runtime check switching between local PyTorch and OpenAI API',
        alternative: 'Hardcoded local-only or cloud-only dependencies',
        reason:
          'Allows local Sentence-Transformers and Cross-Encoder execution when PyTorch is present while falling back cleanly to OpenAI APIs under constrained cloud memory limits.',
      },
    ],
    bottlenecks: [
      {
        title: 'Preventing Unverifiable Citations in LLM Answers',
        solution:
          'Coupled answers with an interactive Legal Document Reader panel that links citations directly to stored chunk positions.',
      },
    ],
  },
  'gas-station-os': {
    title: 'AI Gas Station Operating System',
    subtitle: 'Forecourt Operations Concept Blueprint',
    classification: 'Proposed Concept',
    role: 'System Architect · Proposed Concept',
    summary:
      'A proposed architectural concept—not yet implemented in production—for helping multi-site or independent fuel station operators unify tank telemetry, POS exception triage, vendor restocking, and human-approved pricing workflows.',
    techStack: ['Proposed Architecture', 'Event Ingestion', 'RAG SOP Copilot', 'Human-in-the-Loop Controls', 'FastAPI'],
    systemProfile: [
      { label: 'Stage', value: 'Proposed Concept', sub: 'Architecture design only' },
      { label: 'Target Domain', value: 'Forecourt & Retail Ops', sub: 'Fuel & convenience workflows' },
      { label: 'Safety Model', value: 'Human Approval Gate', sub: 'No autonomous price mutations' },
    ],
    asciiFlow: `[POS + Tank Sensors] ──► [Event Normalizer] ──► [Operational State Store]
                                                        │
                                                        ▼
[Shift Manager UI] ◄── [Approval Gate] ◄── [Triage & Restock Agent]`,
    pipeline: [
      {
        step: 'Telemetry & POS Ingestion',
        desc: 'Proposed normalized ingestion layer for tank level readings, delivery manifests, and POS exception logs.',
      },
      {
        step: 'Operational Context Retrieval',
        desc: 'Pairs live store metrics with indexed vendor SLAs, compliance checklists, and troubleshooting SOPs.',
      },
      {
        step: 'Recommendation & Triage Agent',
        desc: 'Drafts reorder quantities, anomaly alerts, and shift handover summaries without directly mutating pricing or hardware.',
      },
      {
        step: 'Human-in-the-Loop Approval',
        desc: 'Requires explicit manager sign-off before dispatching vendor purchase orders or operational updates.',
      },
    ],
    decisions: [
      {
        title: 'Human-Approved Actions vs. Autonomous Execution',
        choice: 'Recommendation-only outputs with explicit approval gates',
        alternative: 'Fully autonomous pricing and dispatch',
        reason:
          'Fuel margins, regulatory compliance, and vendor orders carry real financial risk; AI should prepare structured decisions for operator approval.',
      },
      {
        title: 'Deterministic Rules Before LLM Reasoning',
        choice: 'Threshold alerts handled deterministically',
        alternative: 'Routing every sensor tick through an LLM',
        reason:
          'Low-tank thresholds and sensor timeouts belong in deterministic rules; LLMs add value when synthesizing multi-source context and SOP guidance.',
      },
    ],
    bottlenecks: [
      {
        title: 'Fragmented Legacy Hardware & POS Protocols',
        solution:
          'Proposed edge adapter boundary isolating vendor-specific formats behind a unified event schema before any AI layer touches the data.',
      },
    ],
  },
};

export default function CaseStudiesModal({ projectId, onClose }: CaseStudiesModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutsideRef = useRef(false);
  const [tabState, setTabState] = useState<{
    projectId: string | null;
    tab: 'overview' | 'architecture' | 'tradeoffs' | 'solutions';
  }>({ projectId: null, tab: 'overview' });

  const activeTab = tabState.projectId === projectId ? tabState.tab : 'overview';
  const setActiveTab = (tab: 'overview' | 'architecture' | 'tradeoffs' | 'solutions') => {
    setTabState({ projectId, tab });
  };

  const data = projectId ? caseStudies[projectId] : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (data) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [data]);

  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="case-study-dialog-title"
      closedby="any"
      onClose={() => {
        if (projectId) onClose();
      }}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        pointerDownOutsideRef.current = isOutsideDialog(e, dialog);
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (pointerDownOutsideRef.current && isOutsideDialog(e, dialog)) {
          dialog.close();
        }
        pointerDownOutsideRef.current = false;
      }}
      className="text-ivory"
    >
      {data && (
        <div className="bg-espresso border border-ivory/20 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[86dvh]">
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-ivory/12 bg-walnut">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-mustard">
                  {data.role}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono rounded-full border ${
                    data.classification === 'Prototype'
                      ? 'bg-sage/20 text-sage border-sage/40'
                      : 'bg-mustard/15 text-mustard border-mustard/40'
                  }`}
                >
                  {data.classification}
                </span>
              </div>
              <h2
                id="case-study-dialog-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-ivory tracking-tight"
              >
                {data.title}
              </h2>
              <p className="text-sm text-taupe">{data.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study dialog"
              className="p-2 rounded-lg bg-espresso border border-ivory/15 text-ivory/80 hover:text-mustard hover:border-mustard transition-colors cursor-pointer shrink-0"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Case study sections"
            className="flex border-b border-ivory/12 bg-walnut/50 overflow-x-auto"
          >
            {(['overview', 'architecture', 'tradeoffs', 'solutions'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-xs sm:text-sm font-mono border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab
                    ? 'text-mustard border-terracotta bg-espresso/60'
                    : 'text-taupe border-transparent hover:text-ivory'
                }`}
              >
                {tab === 'tradeoffs'
                  ? 'Engineering Decisions'
                  : tab === 'solutions'
                  ? 'Bottlenecks & Solutions'
                  : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                    <Shield size={18} className="text-terracotta" aria-hidden="true" />
                    <span>Executive Summary</span>
                  </h3>
                  <p className="text-sm sm:text-base text-ivory/85 leading-relaxed">
                    {data.summary}
                  </p>
                </div>

                {/* System Profile */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {data.systemProfile.map((item) => (
                    <div
                      key={item.label}
                      className="bg-walnut rounded-xl p-4 border border-ivory/12 flex flex-col justify-between gap-1"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-taupe">
                        {item.label}
                      </span>
                      <span className="font-serif text-lg font-semibold text-mustard">
                        {item.value}
                      </span>
                      <span className="text-xs text-ivory/75">{item.sub}</span>
                    </div>
                  ))}
                </div>

                {/* Stack & Verified Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-ivory/12">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-taupe mb-3">
                      System Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {data.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-mono rounded bg-walnut border border-ivory/12 text-ivory/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {data.demo && data.github ? (
                    <div className="flex flex-col justify-end gap-2.5">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-taupe">
                        Verified Links
                      </h4>
                      <div className="flex gap-3">
                        <a
                          href={data.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-semibold bg-terracotta text-espresso rounded-md hover:bg-mustard transition-colors"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                        <a
                          href={data.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium bg-walnut border border-ivory/20 text-ivory rounded-md hover:border-mustard transition-colors"
                        >
                          <FaGithub size={14} aria-hidden="true" />
                          <span>Repository</span>
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col justify-end">
                      <div className="p-3.5 rounded-lg bg-walnut border border-mustard/30 text-xs font-mono text-mustard">
                        Status: Proposed Concept — architectural blueprint only; no production deployment claimed.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                    <Network size={18} className="text-terracotta" aria-hidden="true" />
                    <span>Request &amp; Data Flow</span>
                  </h3>
                  <p className="text-xs font-mono text-taupe">
                    Component topology and sequential execution steps.
                  </p>
                </div>

                <div className="bg-walnut border border-ivory/12 rounded-xl p-4 sm:p-5 overflow-x-auto">
                  <pre className="text-xs font-mono text-sage leading-relaxed whitespace-pre">
                    {data.asciiFlow}
                  </pre>
                </div>

                <div className="space-y-3">
                  {data.pipeline.map((step, idx) => (
                    <div
                      key={step.step}
                      className="flex gap-3.5 items-start bg-walnut/70 border border-ivory/10 rounded-lg p-4"
                    >
                      <div className="w-6 h-6 rounded-full bg-terracotta text-espresso flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-serif text-base font-semibold text-ivory">
                          {step.step}
                        </h4>
                        <p className="text-xs sm:text-sm text-ivory/80 mt-1 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'tradeoffs' && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                    <Server size={18} className="text-terracotta" aria-hidden="true" />
                    <span>Architecture Trade-offs</span>
                  </h3>
                  <p className="text-xs font-mono text-taupe">
                    Explicit decisions across latency, simplicity, and operational constraints.
                  </p>
                </div>

                {data.decisions.map((dec) => (
                  <div
                    key={dec.title}
                    className="bg-walnut border border-ivory/12 rounded-xl overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-ivory/10 bg-espresso/50">
                      <h4 className="text-sm sm:text-base font-semibold text-ivory flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-sage shrink-0" aria-hidden="true" />
                        <span>{dec.title}</span>
                      </h4>
                    </div>
                    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm">
                      <div className="p-3 rounded-lg bg-sage/12 border border-sage/35">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-sage block mb-1">
                          Chosen Approach
                        </span>
                        <span className="font-medium text-ivory">{dec.choice}</span>
                      </div>
                      <div className="p-3 rounded-lg bg-cherry/12 border border-cherry/35">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-terracotta block mb-1">
                          Alternative Not Taken
                        </span>
                        <span className="font-medium text-ivory">{dec.alternative}</span>
                      </div>
                      <div className="md:col-span-2 pt-2 border-t border-ivory/10">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-taupe block mb-1">
                          Rationale
                        </span>
                        <p className="text-ivory/80 leading-relaxed">{dec.reason}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'solutions' && (
              <div className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-serif text-xl font-semibold text-ivory flex items-center gap-2">
                    <Cpu size={18} className="text-terracotta" aria-hidden="true" />
                    <span>Engineering Bottlenecks &amp; Mitigations</span>
                  </h3>
                  <p className="text-xs font-mono text-taupe">
                    Practical failure modes addressed in architecture and implementation.
                  </p>
                </div>

                {data.bottlenecks.map((item) => (
                  <div
                    key={item.title}
                    className="bg-walnut border border-ivory/12 rounded-xl p-5 space-y-3"
                  >
                    <h4 className="font-serif text-lg font-semibold text-mustard">
                      Challenge: {item.title}
                    </h4>
                    <div className="pl-4 border-l-2 border-sage/60">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-sage block mb-1">
                        Design Mitigation
                      </span>
                      <p className="text-sm text-ivory/85 leading-relaxed">{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3.5 border-t border-ivory/12 bg-walnut flex items-center justify-between text-xs font-mono text-taupe">
            <span>The FDE Chronicles · Technical Dossier</span>
            <span>
              Press <kbd className="px-1.5 py-0.5 rounded bg-espresso border border-ivory/20 text-ivory">Esc</kbd> to close
            </span>
          </div>
        </div>
      )}
    </dialog>
  );
}

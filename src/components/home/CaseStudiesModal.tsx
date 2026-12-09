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
  classification: 'Functional Prototype' | 'System Design Blueprint';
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
  'legal-copilot': {
    title: 'Legal Contract Copilot — Auditable Document Intelligence',
    subtitle: 'Hybrid RAG, Citation Grounding & Clause Comparison',
    classification: 'Functional Prototype',
    role: 'Architect & Developer · Applied AI',
    summary:
      'A document intelligence system designed to support contract analysis through hybrid FAISS + BM25 retrieval (RRF k=60), source-grounded responses, paragraph-level citation navigation in Next.js DocumentReader, and structured 2-document clause comparison.',
    github: 'https://github.com/chandratej0510/enterprise-rag-assistant',
    demo: 'https://enterprise-rag-assistant-gules.vercel.app',
    techStack: [
      'FastAPI',
      'Next.js 16',
      'PyPDFLoader',
      'FAISS IndexFlatL2',
      'BM25Okapi',
      'SQLite',
      'Cross-Encoder',
      'OpenAI API',
    ],
    systemProfile: [
      { label: 'Implementation Status', value: 'Functional Prototype', sub: 'Simulated Drive/SharePoint fixtures' },
      { label: 'Retrieval Strategy', value: 'FAISS + BM25 (RRF k=60)', sub: '500-char chunks, 50-char overlap' },
      { label: 'Inference Strategy', value: 'Configurable Dual-Mode', sub: 'Local PyTorch / OpenAI fallback' },
    ],
    asciiFlow: `[PDF Upload / Mock Import] ──► [PyPDFLoader + Splitter (500/50)]
                                          │
                            ┌─────────────┴─────────────┐
                            ▼                           ▼
                    [SQLite + BM25]             [FAISS IndexFlatL2]
                            └─────────────┬─────────────┘
                                          ▼
                             [Reciprocal Rank Fusion (k=60)]
                                          │
                                          ▼
[DocumentReader Scroll] ◄── [Next.js 16] ◄── [CrossEncoder / gpt-4o-mini]`,
    pipeline: [
      {
        step: 'Ingestion & Chunking (ingestion.py)',
        desc: 'PyPDFLoader extracts PDF pages; RecursiveCharacterTextSplitter creates 500-character chunks with 50-character overlap and document_id metadata.',
      },
      {
        step: 'Dual Indexing (vector_store.py & database.py)',
        desc: 'Stores chunks in SQLite (documents + chunks tables), indexes dense embeddings in disk-persisted FAISS IndexFlatL2, and populates BM25Okapi on load.',
      },
      {
        step: 'Hybrid Retrieval & RRF (k=60)',
        desc: 'Queries top_k*3 dense FAISS hits and top_k*3 positive-score BM25 hits, fusing scores via 1 / (60 + rank + 1).',
      },
      {
        step: 'Reranking & Generation (reranker.py & generation.py)',
        desc: 'Reranks via local CrossEncoder (ms-marco-MiniLM-L-6-v2) or gpt-4o-mini (falling back to fallback_rerank), then generates [Citation N]-grounded answers at temperature=0.1.',
      },
      {
        step: 'Citation Navigation & Comparison (DocumentReader.tsx)',
        desc: 'Clicking inline citations scrolls DocumentReader to the cited chunk/page; /api/documents/compare compares up to 15 chunks across 4 legal parameters.',
      },
    ],
    decisions: [
      {
        title: 'Hybrid Search (FAISS + BM25Okapi) vs. Dense-Only Retrieval',
        choice: 'Hybrid retrieval merged with RRF (k=60)',
        alternative: 'Vector-only semantic similarity',
        reason:
          'Contract questions combine semantic phrasing with exact section numbers, party names, and jurisdictions where BM25 precision complements dense embeddings.',
      },
      {
        title: 'Pluggable Local/Cloud Runtime Initialization',
        choice: 'Lazy optional imports + FAISS dimension reconciliation',
        alternative: 'Mandatory heavy PyTorch dependencies',
        reason:
          'Allows local Sentence-Transformers and CrossEncoder execution when available while falling back to OpenAI APIs under tight cloud RAM limits.',
      },
    ],
    bottlenecks: [
      {
        title: 'Enterprise Readiness Gaps in Current Prototype',
        solution:
          'Identified and documented required upgrades: per-tenant SQLite/FAISS isolation and RBAC enforcement, live OAuth connectors replacing /api/documents/external-files fixtures, strict JSON schema parsing in cloud reranker, and hard error propagation instead of zero-vector fallbacks on embedding errors.',
      },
    ],
  },
  'gas-station-os': {
    title: 'AI Gas Station Operating System',
    subtitle: 'Forecourt Operations Architecture',
    classification: 'System Design Blueprint',
    role: 'System Architect · Proposed Concept',
    summary:
      'A system design blueprint—not yet implemented in code—for helping independent fuel station operators unify tank telemetry, POS exception triage, vendor restocking, and human-approved pricing workflows.',
    techStack: ['System Design Blueprint', 'Event Ingestion', 'SOP RAG', 'Human Approval Gates', 'FastAPI'],
    systemProfile: [
      { label: 'Implementation Status', value: 'System Design Blueprint', sub: 'Architecture only; no production claim' },
      { label: 'Target Domain', value: 'Forecourt & Retail Ops', sub: 'Fuel inventory & shift workflows' },
      { label: 'Safety Model', value: 'Human Approval Gate', sub: 'No autonomous price mutations' },
    ],
    asciiFlow: `[POS + Tank Sensors] ──► [Edge Adapter] ──► [Operational State Store]
                                                    │
                                                    ▼
[Manager Approval UI] ◄── [Policy Gate] ◄── [Triage & Restock Agent]`,
    pipeline: [
      {
        step: 'Telemetry & POS Ingestion',
        desc: 'Proposed normalized ingestion boundary for tank sensor readings, delivery manifests, and POS exception logs.',
      },
      {
        step: 'Deterministic Threshold Rules',
        desc: 'Low-tank alerts and sensor disconnects evaluated deterministically before invoking LLM reasoning.',
      },
      {
        step: 'SOP-Grounded Triage Agent',
        desc: 'Synthesizes context with indexed vendor SLAs and compliance SOPs to draft reorder or troubleshooting recommendations.',
      },
      {
        step: 'Human-in-the-Loop Approval',
        desc: 'Requires explicit manager sign-off before dispatching purchase orders or updating operational settings.',
      },
    ],
    decisions: [
      {
        title: 'Human-Approved Recommendations vs. Autonomous Execution',
        choice: 'Explicit approval gates for financial and pricing actions',
        alternative: 'Autonomous pricing and vendor dispatch',
        reason:
          'Fuel margins and compliance obligations carry direct financial risk; AI prepares structured recommendations rather than mutating systems autonomously.',
      },
    ],
    bottlenecks: [
      {
        title: 'Legacy POS & Sensor Protocol Fragmentation',
        solution:
          'Proposed edge adapter boundary isolating vendor-specific formats behind one canonical event schema.',
      },
    ],
  },
  'career-os': {
    title: 'AI Career Intelligence Platform',
    subtitle: 'Application Tracking & NLP Matcher',
    classification: 'Functional Prototype',
    role: 'Full-Stack & NLP Developer',
    summary:
      'A functional prototype combining an Angular 19 Signals/CDK Kanban application tracker and Chart.js analytics with a FastAPI NLP microservice for PDF resume parsing, skill-gap extraction, and role archetype classification.',
    github: 'https://github.com/chandratej0510/ai-career-platform',
    demo: 'https://ai-career-platform-pink-nine.vercel.app/',
    techStack: ['Angular 19', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'FastAPI', 'Sentence-Transformers', 'pypdf'],
    systemProfile: [
      { label: 'Implementation Status', value: 'Functional Prototype', sub: 'GitHub repo & Vercel UI' },
      { label: 'Frontend Architecture', value: 'Angular 19 Signals', sub: 'Kanban CDK & Chart.js' },
      { label: 'NLP Backend', value: 'FastAPI Service', sub: 'KNOWN_SKILLS regex + MiniLM' },
    ],
    asciiFlow: `[Angular 19 Kanban + Signals] ──► [FastAPI /api/match]
             │                             │
     [Chart.js Analytics]          [pypdf + KNOWN_SKILLS Regex]
                                           │
                                           ▼
                               [all-MiniLM-L6-v2 Cosine + Role Match]`,
    pipeline: [
      {
        step: 'Application Tracking UI',
        desc: 'Angular 19 standalone components and Signals manage interactive Kanban stages and Chart.js analytics.',
      },
      {
        step: 'PDF Parsing & Skill Extraction',
        desc: 'FastAPI extracts text via pypdf and matches against the KNOWN_SKILLS regex ontology to list overlapping and missing skills.',
      },
      {
        step: 'Semantic Alignment & Role Archetype',
        desc: 'Encodes resume and JD via all-MiniLM-L6-v2, computes cosine similarity, and classifies closest role archetype.',
      },
    ],
    decisions: [
      {
        title: 'Ontology Diffs Paired with Embedding Similarity',
        choice: 'Regex KNOWN_SKILLS extraction alongside cosine similarity',
        alternative: 'Opaque single similarity score',
        reason:
          'Candidates need concrete missing technologies surfaced explicitly rather than a single opaque percentage.',
      },
    ],
    bottlenecks: [
      {
        title: 'Raw Cosine Range Interpretability',
        solution:
          'Prototype scales raw cosine similarity for UI readability, while productionization should calibrate scores against labeled match percentiles.',
      },
    ],
  },
  'resume-screener': {
    title: 'AI Resume Screener',
    subtitle: 'Semantic Candidate Ranking',
    classification: 'Functional Prototype',
    role: 'Applied AI Developer',
    summary:
      'A functional prototype ranking multiple uploaded PDF resumes against a job description by extracting 5–35 word technical signal sentences and averaging top-5 sentence cosine similarities.',
    github: 'https://github.com/chandratej0510/ai-resume-screener',
    demo: 'https://ai-resume-screener-red-six.vercel.app/',
    techStack: ['Python', 'FastAPI', 'Sentence-Transformers', 'Angular 18', 'PyTorch', 'pypdf'],
    systemProfile: [
      { label: 'Implementation Status', value: 'Functional Prototype', sub: 'Angular 18 + FastAPI' },
      { label: 'Embedding Model', value: 'all-MiniLM-L6-v2', sub: 'Sentence-level encoding' },
      { label: 'Scoring Method', value: 'Top-5 Sentence Mean', sub: 'PyTorch util.cos_sim' },
    ],
    asciiFlow: `[Multi-PDF Upload + JD] ──► [Angular 18 UI] ──► [FastAPI /match]
                                                       │
                                                       ▼
                                               [pypdf.PdfReader]
                                                       │
                                                       ▼
                                      [5-35 Word Signal Filter + MiniLM]
                                                       │
                                                       ▼
[Ranked Cards + Highlights] ◄── [JSON Scores] ◄── [Top-5 Mean cos_sim]`,
    pipeline: [
      {
        step: 'PDF Validation & Extraction',
        desc: 'Validates .pdf extension and extracts text asynchronously using pypdf.PdfReader.',
      },
      {
        step: 'Technical Signal Segmentation',
        desc: 'Splits text on sentence boundaries and bullets, retaining concise 5–35 word technical signals.',
      },
      {
        step: 'Sentence-Level Cosine Ranking',
        desc: 'Computes util.cos_sim between job embedding and candidate sentences, averaging top-5 scores and surfacing top-3 bullet highlights.',
      },
    ],
    decisions: [
      {
        step: '',
        title: 'Sentence-Level Top-5 Aggregation vs. Whole-Resume Embedding',
        choice: 'Segment 5–35 word signals and average top-5 cosine matches',
        alternative: 'Single truncated resume vector',
        reason:
          'Avoids truncating multi-page resumes at transformer token limits and surfaces exact evidence bullets for recruiters.',
      } as Decision,
    ],
    bottlenecks: [
      {
        title: 'Scanned Image PDFs & Batch Concurrency',
        solution:
          'Current prototype validates empty extraction cleanly; scaling beyond small batches requires OCR fallback and background job queues.',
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
          <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-ivory/12 bg-walnut">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-mustard">
                  {data.role}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono rounded-full border ${
                    data.classification === 'Functional Prototype'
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
                  ? 'Limitations & Mitigations'
                  : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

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
                        Status: System Design Blueprint — architecture design only.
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
                    Observed repository topology and execution steps.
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
                    <span>Architecture Decisions &amp; Trade-offs</span>
                  </h3>
                  <p className="text-xs font-mono text-taupe">
                    Explicit decisions across retrieval precision, dependencies, and maintainability.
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
                    <span>Known Limitations &amp; Enterprise Mitigations</span>
                  </h3>
                  <p className="text-xs font-mono text-taupe">
                    Observed scope boundaries and requirements for production deployment.
                  </p>
                </div>

                {data.bottlenecks.map((item) => (
                  <div
                    key={item.title}
                    className="bg-walnut border border-ivory/12 rounded-xl p-5 space-y-3"
                  >
                    <h4 className="font-serif text-lg font-semibold text-mustard">
                      {item.title}
                    </h4>
                    <div className="pl-4 border-l-2 border-sage/60">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-sage block mb-1">
                        Recommended Engineering Mitigation
                      </span>
                      <p className="text-sm text-ivory/85 leading-relaxed">{item.solution}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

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

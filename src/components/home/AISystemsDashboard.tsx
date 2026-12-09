'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Bot, Cpu, Network, Terminal } from 'lucide-react';

interface SystemModule {
  id: string;
  title: string;
  icon: typeof Database;
  maturityLabel: string;
  businessProblem: string;
  architectureOverview: string;
  implementedComponents: string[];
  illustrativeNote: string;
  proposedImprovements: string[];
  dataFlow: string[];
  engineeringDecisions: string;
  technologySelection: { label: string; value: string }[];
  tradeoffs: string;
  failureScenarios: string;
  reliabilityConsiderations: string;
  evaluationStrategy: string;
  trace: { tag: string; text: string }[];
}

const systems: SystemModule[] = [
  {
    id: 'rag',
    title: 'Hybrid RAG Pipeline',
    icon: Database,
    maturityLabel: 'Implemented in Legal Contract Copilot (Functional Prototype)',
    businessProblem:
      'Legal and compliance reviewers cannot rely on standard LLM chat when exact clause numbers, jurisdiction terms, and verifiable source passages are mandatory—hallucinations create direct contractual risk.',
    architectureOverview:
      'A FastAPI + SQLite + FAISS + BM25 retrieval pipeline paired with a Next.js citation reader. Uploaded PDFs are parsed, chunked, indexed in both dense vector space and lexical BM25, fused via Reciprocal Rank Fusion (RRF), reranked, and injected into a strict citation-grounded prompt.',
    implementedComponents: [
      'Ingestion & Parsing: PyPDFLoader extracts PDF pages via POST /api/documents/upload (with simulated Drive/SharePoint fixture imports in /api/documents/external-files).',
      'Chunking Strategy: RecursiveCharacterTextSplitter with chunk_size=500 and chunk_overlap=50 characters, preserving source filename, page index, and document_id UUID.',
      'Dense Semantic Retrieval: FAISS IndexFlatL2 persisted on disk (data/faiss.index), encoding with text-embedding-3-small (1536-d) or local all-MiniLM-L6-v2 (384-d) and querying top_k * 3 candidates.',
      'BM25 Lexical Retrieval: rank_bm25.BM25Okapi built from SQLite chunk records using lowercase whitespace tokenization, retrieving top_k * 3 positive-score hits.',
      'Reciprocal Rank Fusion: Merges dense and lexical rankings with k=60 (1 / (60 + rank + 1)), passing top_k * 2 fused candidates to reranking.',
      'Reranking: Configurable local CrossEncoder (cross-encoder/ms-marco-MiniLM-L-6-v2) or OpenAI gpt-4o-mini reranker, falling back to token-overlap fallback_rerank().',
      'Context & LLM Inference: Formats chunks as [Citation N - source (Page P)] and calls gpt-4o-mini (temperature=0.1) instructing refusal if context is insufficient.',
      'Source-Grounded Citations: Returns RetrievedContext items with latency_ms; Next.js DocumentReader highlights and scrolls to cited chunks.',
    ],
    illustrativeNote:
      'Simulated external Google Drive / SharePoint connectors and illustrative execution log below demonstrate integration flow without live enterprise OAuth.',
    proposedImprovements: [
      'Per-tenant vector/SQLite namespaces and RBAC enforcement on retrieval queries.',
      'Structure-aware clause splitting (header/section boundaries) over fixed 500-char windows.',
      'Strict JSON schema wrapper for cloud reranker responses and hard error propagation instead of silent zero-vector embedding fallback.',
    ],
    dataFlow: [
      'PDF upload / simulated connector → PyPDFLoader → RecursiveCharacterTextSplitter (500 / 50)',
      'SQLite (documents & chunks tables) + FAISS IndexFlatL2 persistence',
      'Query → Parallel FAISS (top_k*3) + BM25Okapi (top_k*3) → RRF (k=60)',
      'Cross-Encoder / LLM Reranker (or lexical fallback) → Top-k context → gpt-4o-mini → Cited Answer + DocumentReader scroll',
    ],
    engineeringDecisions:
      'Chose hybrid FAISS + BM25 over dense-only search because legal queries mix conceptual phrasing ("termination rights") with exact strings ("Section 12(b)", "Delaware"). Chose SQLite + local FAISS for zero-ops portability during prototype validation.',
    technologySelection: [
      { label: 'Retrieval', value: 'FAISS + BM25 (RRF k=60)' },
      { label: 'Reranking', value: 'CrossEncoder / gpt-4o-mini' },
      { label: 'Generation & UI', value: 'gpt-4o-mini · Next.js 16' },
    ],
    tradeoffs:
      'IndexFlatL2 guarantees exact nearest-neighbor search without ANN tuning overhead, trading sub-linear scaling at millions of vectors for deterministic accuracy on small-to-medium contract corpora.',
    failureScenarios:
      'Missing OPENAI_API_KEY raises HTTP 502 during generation; embedding API exceptions currently return zero vectors; cloud reranker JSON format mismatches drop to fallback_rerank(); non-PDF uploads return HTTP 400.',
    reliabilityConsiderations:
      'Empty context short-circuits LLM calls with a deterministic refusal string. Production readiness requires tenant isolation, retry/backoff policies, and surfacing embedding failures explicitly rather than returning zero vectors.',
    evaluationStrategy:
      'Reproducible benchmark suite defined in portfolio evaluation framework (Retrieval Recall@5, MRR, citation accuracy, groundedness, P50/P95 latency, inference cost, fallback recovery) — marked Evaluation pending until executed against a live backend.',
    trace: [
      { tag: 'INGEST', text: 'PyPDFLoader splits contract into 500-char chunks (overlap 50) -> SQLite.' },
      { tag: 'SEARCH', text: 'FAISS IndexFlatL2 (top_k*3) + BM25Okapi (top_k*3) fused via RRF (k=60).' },
      { tag: 'RERANK', text: 'CrossEncoder / gpt-4o-mini scores fused candidates (fallback_rerank on error).' },
      { tag: 'GROUND', text: 'gpt-4o-mini (temp=0.1) emits [Citation N] markers linked to DocumentReader.' },
    ],
  },
  {
    id: 'agents',
    title: 'Agentic Orchestration',
    icon: Bot,
    maturityLabel: 'Applied Engineering Pattern (Work & Blueprints)',
    businessProblem:
      'Single-prompt LLM calls break down on multi-step business workflows that require conditional branching, external system lookups, validation gates, and human sign-off.',
    architectureOverview:
      'Stateful graph-based orchestration (LangGraph / LangChain) separating deterministic business rules, typed tool invocations, and bounded LLM reasoning nodes.',
    implementedComponents: [
      'Stateful multi-agent workflows engineered in professional experience using LangChain and LangGraph with tool routing.',
      'Deterministic threshold and schema checks decoupled from probabilistic LLM steps in system blueprints (e.g., AI Gas Station OS).',
    ],
    illustrativeNote:
      'The step-by-step execution trace and supervisor-router topology shown here represent an illustrative reference pattern rather than a live multi-tenant production cluster.',
    proposedImprovements: [
      'OpenTelemetry span tracing per graph node and automated replay regression tests for tool failures.',
      'Formal human-in-the-loop approval checkpoints before state-mutating tool calls.',
    ],
    dataFlow: [
      'Incoming task -> Deterministic rule & input validation',
      'Supervisor / Router node selects specialized tool or retrieval branch',
      'Schema-validated tool execution + output verification',
      'Bounded retry / fallback branch -> Human approval or structured response',
    ],
    engineeringDecisions:
      'Keep routing explicit via typed state graphs instead of unconstrained autonomous loops so failure modes remain inspectable and debuggable.',
    technologySelection: [
      { label: 'Orchestration', value: 'LangGraph / LangChain' },
      { label: 'Contracts', value: 'Pydantic Typed Schemas' },
      { label: 'Control Pattern', value: 'Bounded State Machine' },
    ],
    tradeoffs:
      'Explicit state graphs require upfront workflow modeling compared to free-form ReAct prompts, but dramatically reduce runaway token loops and unpredictable tool calls.',
    failureScenarios:
      'Tool timeouts, malformed JSON arguments from LLMs, stale context across hops, and infinite self-correction loops.',
    reliabilityConsiderations:
      'Enforce max-step caps, idempotent tool handlers, deterministic fallback branches, and explicit human confirmation for financial or operational mutations.',
    evaluationStrategy:
      'Evaluate trajectory correctness (tool selection accuracy), schema adherence rate, end-to-end task completion, and graceful degradation under injected tool errors.',
    trace: [
      { tag: 'VALIDATE', text: 'Pydantic input contract verified before graph entry.' },
      { tag: 'ROUTE', text: 'State router dispatches retrieval and verification sub-tasks.' },
      { tag: 'GUARD', text: 'Deterministic policy checks validate output bounds.' },
      { tag: 'HANDOFF', text: 'Commits structured payload or routes to human approval gate.' },
    ],
  },
  {
    id: 'inference',
    title: 'Pluggable Inference Layer',
    icon: Cpu,
    maturityLabel: 'Implemented in Legal Contract Copilot',
    businessProblem:
      'Teams often need local CPU/on-prem execution for privacy or zero API spend during development, while also needing lightweight serverless cloud APIs when deployed within tight RAM limits (e.g., 512MB container tiers).',
    architectureOverview:
      'Environment-configured provider abstraction in VectorStoreService and RerankerService using dynamic lazy imports to run local Sentence-Transformers/CrossEncoders or OpenAI APIs seamlessly.',
    implementedComponents: [
      'Dynamic try/except import checks for sentence_transformers (HAS_LOCAL_EMBEDDINGS, HAS_LOCAL_RERANKER).',
      'Automatic fallback to OpenAI (text-embedding-3-small, gpt-4o-mini) if local packages are absent or fail initialization.',
      'FAISS index dimension check on startup: automatically reconciles provider/model when loading an existing 384-d vs. 1536-d index.',
    ],
    illustrativeNote:
      'Log lines below illustrate runtime provider selection logic observed in vector_store.py and reranker.py.',
    proposedImprovements: [
      'Unified provider interface supporting Anthropic/Vertex AI alongside OpenAI and local Hugging Face models.',
      'Index metadata manifest recording embedding model + dimension to block cross-model mismatch on append.',
    ],
    dataFlow: [
      'Startup reads RAG_EMBEDDING_PROVIDER and RAG_RERANKER_PROVIDER',
      'Checks local package availability + existing FAISS index dimension',
      'Routes embedding/rerank calls to local PyTorch runtime or OpenAI client',
      'Reranker exceptions fall back to keyword-overlap scoring (fallback_rerank)',
    ],
    engineeringDecisions:
      'Used lazy optional imports instead of hard PyTorch dependencies in requirements so the same codebase runs on memory-constrained cloud hosts without OOM crashes.',
    technologySelection: [
      { label: 'API Layer', value: 'FastAPI + Env Config' },
      { label: 'Local Runtime', value: 'Sentence-Transformers' },
      { label: 'Cloud Runtime', value: 'OpenAI APIs' },
    ],
    tradeoffs:
      'Switching providers mid-corpus invalidates vector compatibility if dimensions differ (384 vs. 1536); startup reconciliation prevents crashes but requires re-indexing to switch models cleanly.',
    failureScenarios:
      'Missing local weights, OpenAI quota/rate-limit errors, and silent embedding dimension mismatch.',
    reliabilityConsiderations:
      'Graceful initialization fallback keeps the service healthy at boot; production deployments should version indices by embedding model ID and surface hard alerts on API failures.',
    evaluationStrategy:
      'Compare retrieval MRR, P50/P95 latency, and per-query cost across local MiniLM vs. OpenAI text-embedding-3-small configurations.',
    trace: [
      { tag: 'ENV', text: 'Inspects RAG_EMBEDDING_PROVIDER and HAS_LOCAL_EMBEDDINGS.' },
      { tag: 'SYNC', text: 'Verifies FAISS index dimension (384 local vs. 1536 OpenAI).' },
      { tag: 'ROUTE', text: 'Dispatches inference to local CPU model or OpenAI endpoint.' },
      { tag: 'RECOVER', text: 'Falls back to deterministic overlap scoring if reranker fails.' },
    ],
  },
  {
    id: 'vector',
    title: 'Semantic Candidate Matching',
    icon: Network,
    maturityLabel: 'Implemented in Resume Screener & Career Platform',
    businessProblem:
      'Traditional keyword ATS filters miss qualified candidates who phrase equivalent engineering skills differently and offer little transparency into why a match score was assigned.',
    architectureOverview:
      'FastAPI NLP microservices combining pypdf extraction, regex skill-ontology extraction, Sentence-Transformer embeddings (all-MiniLM-L6-v2), and cosine similarity ranking for Angular frontends.',
    implementedComponents: [
      'AI Resume Screener: pypdf text extraction -> sentence segmentation (5-35 words) -> top-5 sentence cosine average + top-3 highlight extraction.',
      'AI Career Platform: pypdf extraction -> KNOWN_SKILLS regex gap analysis -> document-level cosine similarity + semantic role archetype classification.',
    ],
    illustrativeNote:
      'Trace summarizes the deterministic + embedding pipeline across both FastAPI matcher services.',
    proposedImprovements: [
      'Replace heuristic score scaling (sim * 100 * 1.5 in Career Platform) with calibrated percentile bands.',
      'Add OCR fallback for scanned image-only PDFs where pypdf returns empty text.',
    ],
    dataFlow: [
      'Angular UI uploads PDF(s) + job description via multipart/form-data',
      'pypdf extracts raw text (rejects non-PDF or empty text with HTTP 400)',
      'all-MiniLM-L6-v2 encodes job text, resume sentences/text, and role archetypes',
      'Returns ranked scores, overlapping/missing skills, and highlighted evidence sentences',
    ],
    engineeringDecisions:
      'Sentence-level matching in Resume Screener avoids diluting strong bullet points inside long resumes, while regex skill ontology in Career Platform preserves exact missing-technology visibility.',
    technologySelection: [
      { label: 'Encoder', value: 'all-MiniLM-L6-v2' },
      { label: 'Similarity', value: 'Cosine Distance (PyTorch/sklearn)' },
      { label: 'Extraction', value: 'pypdf + Regex Ontology' },
    ],
    tradeoffs:
      'In-process encoding keeps infrastructure simple for small candidate batches, but large concurrent uploads would require async worker queues and persistent vector storage.',
    failureScenarios:
      'Scanned PDFs yielding empty text, multi-column layout scrambling sentence boundaries, and uncalibrated cosine thresholds.',
    reliabilityConsiderations:
      'Explicit HTTP 400 validation for non-PDFs and empty extractions prevents silent zero scores; sentence length filtering (5-35 words) strips headers and noisy fragments.',
    evaluationStrategy:
      'Benchmark ranking correlation (NDCG@5) against human recruiter annotations across anonymized resumes and calibrated score distributions.',
    trace: [
      { tag: 'PARSE', text: 'pypdf extracts text; rejects empty or non-PDF uploads (HTTP 400).' },
      { tag: 'CHUNK', text: 'Segments 5-35 word candidate signals and runs KNOWN_SKILLS ontology.' },
      { tag: 'ENCODE', text: 'all-MiniLM-L6-v2 computes embeddings for JD and resume signals.' },
      { tag: 'EXPLAIN', text: 'Returns score, missing skills, and top matching resume sentences.' },
    ],
  },
];

type DetailTab = 'overview' | 'decisions' | 'reliability';

export default function AISystemsDashboard() {
  const [activeSystem, setActiveSystem] = useState(systems[0].id);
  const [detailTab, setDetailTab] = useState<DetailTab>('overview');

  const current = systems.find((s) => s.id === activeSystem) ?? systems[0];
  const CurrentIcon = current.icon;

  return (
    <section id="ai-systems" className="bg-walnut py-20 sm:py-24 border-b border-ivory/12">
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-ivory/12">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-mustard block">
              ENGINEERING ARCHITECTURE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              AI Systems Control Center
            </h2>
            <p className="text-ivory/80 text-base sm:text-lg leading-relaxed">
              An architectural exploration of retrieval systems, agentic orchestration, inference routing, and applied machine learning across my engineering projects.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-espresso border border-ivory/15 w-fit shrink-0">
            <span className="w-2 h-2 rounded-full bg-sage" aria-hidden="true" />
            <span className="text-xs font-mono text-ivory/85">
              Code-Verified Architecture Notes
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Module Selector */}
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
                  onClick={() => {
                    setActiveSystem(sys.id);
                    setDetailTab('overview');
                  }}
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
                      {sys.maturityLabel}
                    </span>
                  </div>
                </button>
              );
            })}

            <div className="p-4 rounded-xl bg-espresso/40 border border-ivory/10">
              <p className="font-hand text-xl text-mustard">
                &ldquo;A working notebook is not a deployment strategy.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Detailed Architectural Inspector */}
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
                {/* Header */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-walnut border border-ivory/15 text-terracotta shrink-0">
                    <CurrentIcon size={22} aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-sage block">
                      {current.maturityLabel}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-ivory">
                      {current.title}
                    </h3>
                    <p className="text-sm text-ivory/80 leading-relaxed">
                      <strong className="text-mustard font-medium">Business Problem: </strong>
                      {current.businessProblem}
                    </p>
                  </div>
                </div>

                {/* Technology Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {current.technologySelection.map((spec) => (
                    <div
                      key={spec.label}
                      className="bg-walnut/85 rounded-xl p-3.5 border border-ivory/12"
                    >
                      <div className="text-[11px] font-mono uppercase tracking-wider text-taupe mb-1">
                        {spec.label}
                      </div>
                      <div className="text-sm font-semibold text-mustard">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inner Sub-Tabs */}
                <div
                  role="tablist"
                  aria-label="Architecture module aspects"
                  className="flex flex-wrap gap-2 border-b border-ivory/12 pb-3"
                >
                  {(
                    [
                      { id: 'overview', label: 'Architecture & Flow' },
                      { id: 'decisions', label: 'Decisions & Trade-offs' },
                      { id: 'reliability', label: 'Failures, Reliability & Eval' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={detailTab === t.id}
                      onClick={() => setDetailTab(t.id)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-mono border transition-colors cursor-pointer ${
                        detailTab === t.id
                          ? 'bg-terracotta text-espresso border-terracotta font-semibold'
                          : 'bg-walnut text-ivory/80 border-ivory/15 hover:border-ivory/30'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* Sub-Tab Content */}
                {detailTab === 'overview' && (
                  <div className="space-y-4">
                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-mustard">
                        Architecture Overview
                      </h4>
                      <p className="text-sm text-ivory/85 leading-relaxed">
                        {current.architectureOverview}
                      </p>
                    </div>

                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-sage">
                        Implemented Components (Verified in Source)
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ivory/82 list-disc pl-5">
                        {current.implementedComponents.map((item) => (
                          <li key={item} className="leading-relaxed">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-taupe">
                        Data &amp; Execution Flow
                      </h4>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-ivory/82">
                        {current.dataFlow.map((step, i) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="font-mono text-mustard shrink-0">0{i + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}

                {detailTab === 'decisions' && (
                  <div className="space-y-4">
                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-sage">
                        Engineering Decisions
                      </h4>
                      <p className="text-sm text-ivory/85 leading-relaxed">
                        {current.engineeringDecisions}
                      </p>
                    </div>

                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-mustard">
                        Architectural Trade-offs
                      </h4>
                      <p className="text-sm text-ivory/85 leading-relaxed">
                        {current.tradeoffs}
                      </p>
                    </div>

                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-terracotta">
                        Proposed Improvements (Not Yet Implemented)
                      </h4>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-ivory/82 list-disc pl-5">
                        {current.proposedImprovements.map((imp) => (
                          <li key={imp}>{imp}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {detailTab === 'reliability' && (
                  <div className="space-y-4">
                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-terracotta">
                        Failure Scenarios
                      </h4>
                      <p className="text-sm text-ivory/85 leading-relaxed">
                        {current.failureScenarios}
                      </p>
                    </div>

                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-sage">
                        Reliability Considerations
                      </h4>
                      <p className="text-sm text-ivory/85 leading-relaxed">
                        {current.reliabilityConsiderations}
                      </p>
                    </div>

                    <div className="bg-walnut/60 rounded-xl p-4 border border-ivory/10 space-y-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-mustard">
                        Evaluation Strategy
                      </h4>
                      <p className="text-sm text-ivory/85 leading-relaxed">
                        {current.evaluationStrategy}
                      </p>
                    </div>

                    <p className="text-xs font-mono text-taupe px-1">
                      Note: {current.illustrativeNote}
                    </p>
                  </div>
                )}

                {/* Explicitly Labeled Illustrative Execution Trace */}
                <div className="bg-walnut/60 rounded-xl border border-ivory/12 p-4 sm:p-5 font-mono text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-ivory/10 text-taupe">
                    <span className="flex items-center gap-2 min-w-0 break-all">
                      <Terminal size={14} className="text-terracotta shrink-0" aria-hidden="true" />
                      <span>illustrative_architecture_trace.log</span>
                    </span>
                    <span className="text-[11px] text-mustard">
                      Illustrative Execution Log (Not Live Telemetry)
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {current.trace.map((line) => (
                      <div key={line.tag} className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="text-mustard shrink-0 sm:w-24">[{line.tag}]</span>
                        <span className="text-ivory/85 leading-relaxed min-w-0 break-words">
                          {line.text}
                        </span>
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

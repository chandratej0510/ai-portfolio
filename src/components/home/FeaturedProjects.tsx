'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  ArrowRight,
  Server,
  Search,
  Fuel,
  BarChart3,
  ShieldAlert,
  CheckCircle2,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Link from 'next/link';
import CaseStudiesModal from './CaseStudiesModal';

type ProjectStatus =
  | 'Functional Prototype'
  | 'Deployed Application'
  | 'System Design Blueprint'
  | 'In Development';

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  featured?: boolean;
  businessProblem: string;
  engineeringSolution: string;
  architectureSummary: string;
  keyDecisions: string;
  limitations: string;
  tags: string[];
  icon: typeof Search;
  links?: {
    demo: string;
    github: string;
  };
}

const legalCapabilities = [
  'Hybrid retrieval (FAISS IndexFlatL2 + BM25Okapi)',
  'Reciprocal Rank Fusion (k=60)',
  'Configurable local/OpenAI embeddings & rerankers',
  'Paragraph-level citation navigation (DocumentReader)',
  'Structured 2-document clause comparison',
  'Document ingestion & SQLite metadata indexing',
];

const projects: ProjectItem[] = [
  {
    id: 'legal-copilot',
    title: 'Legal Contract Copilot — Auditable Document Intelligence',
    subtitle: 'Flagship Applied AI Engineering Project',
    status: 'Functional Prototype',
    featured: true,
    businessProblem:
      'Legal and procurement teams reviewing multi-page agreements struggle with ungrounded LLM summaries that omit exact section numbers, conflate clauses across contracts, or cannot be traced back to source text.',
    engineeringSolution:
      'A document intelligence system designed to support contract analysis through hybrid retrieval, source-grounded responses, citation verification, and structured clause comparison.',
    architectureSummary:
      'FastAPI backend with PyPDFLoader + RecursiveCharacterTextSplitter (500/50), SQLite (documents & chunks), disk-persisted FAISS IndexFlatL2 + BM25Okapi fused with RRF (k=60), CrossEncoder / gpt-4o-mini reranker with lexical fallback, and Next.js 16 DocumentReader for click-to-scroll citation inspection.',
    keyDecisions:
      'Paired dense embeddings with BM25 lexical search so exact clause IDs (e.g., "Section 8.2(b)") are preserved alongside semantic intent, and added lazy optional imports so the backend runs locally on PyTorch or falls back cleanly to OpenAI APIs in memory-constrained containers.',
    limitations:
      'Prototype scope: open CORS (["*"]), single shared SQLite/FAISS store without tenant isolation or RBAC enforcement, simulated Drive/SharePoint fixtures in /api/documents/external-files, and no automated eval suite in the upstream repo (addressed by this portfolio’s evaluation harness).',
    tags: [
      'FastAPI',
      'Next.js 16',
      'FAISS',
      'BM25Okapi + RRF',
      'SQLite',
      'Cross-Encoder',
      'OpenAI API',
      'Sentence-Transformers',
    ],
    icon: Server,
    links: {
      demo: 'https://enterprise-rag-assistant-gules.vercel.app',
      github: 'https://github.com/chandratej0510/enterprise-rag-assistant',
    },
  },
  {
    id: 'gas-station-os',
    title: 'AI Gas Station Operating System',
    subtitle: 'Forecourt Operations Architecture',
    status: 'System Design Blueprint',
    businessProblem:
      'Independent fuel station operators manage fragmented tank telemetry, POS exceptions, vendor fuel deliveries, and shift handovers across disconnected spreadsheets and legacy point-of-sale tools.',
    engineeringSolution:
      'A system design blueprint uniting deterministic operational rules (low-tank thresholds, sensor timeouts) with an LLM triage and restocking copilot gated by mandatory human approval.',
    architectureSummary:
      'Proposed edge adapter layer normalizing POS and tank sensor feeds into an operational state store, paired with SOP retrieval and human-in-the-loop approval before vendor purchase orders or price updates.',
    keyDecisions:
      'Separated deterministic threshold alerting from LLM reasoning and blocked autonomous pricing mutations to prevent financial or compliance risk.',
    limitations:
      'System Design Blueprint only—not yet implemented in code, with no live hardware adapters or customer deployments.',
    tags: ['System Design Blueprint', 'Event Telemetry', 'Human-in-the-Loop', 'SOP RAG', 'FastAPI'],
    icon: Fuel,
  },
  {
    id: 'career-os',
    title: 'AI Career Intelligence Platform',
    subtitle: 'Application Tracking & NLP Matcher',
    status: 'Functional Prototype',
    businessProblem:
      'Job seekers track dozens of applications in static spreadsheets without structured feedback on skill gaps or alignment against specific job descriptions.',
    engineeringSolution:
      'Combines an Angular 19 Signals/CDK drag-and-drop Kanban dashboard and Chart.js analytics with a FastAPI NLP microservice for PDF resume parsing, regex skill-gap extraction, and role archetype classification.',
    architectureSummary:
      'Angular 19 standalone frontend communicating with a Python FastAPI service running pypdf, KNOWN_SKILLS ontology extraction, and Sentence-Transformers (all-MiniLM-L6-v2) cosine similarity.',
    keyDecisions:
      'Decoupled Python NLP inference into FastAPI while keeping UI Kanban state reactive via Angular Signals, pairing semantic similarity with explicit skill-ontology diffs for transparent gap reporting.',
    limitations:
      'Prototype score scaling applies a heuristic multiplier (sim_score * 100 * 1.5 capped at 100) and open CORS; lacks user-level persistent cloud database syncing across devices.',
    tags: ['Angular 19', 'TypeScript', 'FastAPI', 'Sentence-Transformers', 'Chart.js', 'pypdf'],
    icon: Layers,
    links: {
      demo: 'https://ai-career-platform-pink-nine.vercel.app/',
      github: 'https://github.com/chandratej0510/ai-career-platform',
    },
  },
  {
    id: 'resume-screener',
    title: 'AI Resume Screener',
    subtitle: 'Semantic Candidate Ranking',
    status: 'Functional Prototype',
    businessProblem:
      'Exact-keyword resume screening penalizes qualified engineers whose experience is phrased differently from the job description.',
    engineeringSolution:
      'Batch PDF resume screener extracting 5–35 word technical signal sentences and ranking candidates via top-5 sentence cosine similarity against the job description, alongside top matching evidence bullets.',
    architectureSummary:
      'Angular 18 drag-and-drop UI posting multipart PDFs to FastAPI, parsed via pypdf.PdfReader and scored in-memory with Sentence-Transformers (all-MiniLM-L6-v2) and PyTorch util.cos_sim.',
    keyDecisions:
      'Scored resumes by averaging the top 5 matching sentences rather than a single truncated document embedding, preventing strong technical experience from being diluted by formatting.',
    limitations:
      'In-memory single-request scoring suits small candidate batches; lacks OCR for image-based PDFs and persistent candidate database indexing.',
    tags: ['Python', 'FastAPI', 'Sentence-Transformers', 'Angular 18', 'PyTorch', 'pypdf'],
    icon: Search,
    links: {
      demo: 'https://ai-resume-screener-red-six.vercel.app/',
      github: 'https://github.com/chandratej0510/ai-resume-screener',
    },
  },
];

export default function FeaturedProjects() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'All' | ProjectStatus>('All');

  const visibleProjects =
    filter === 'All' ? projects : projects.filter((p) => p.status === filter);

  return (
    <section
      id="projects"
      className="ivory-sheet py-20 sm:py-24 border-b border-espresso/15"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-espresso/15">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta-ink block">
              Case Studies &amp; Builds
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              Selected Engineering Projects
            </h2>
            <p className="text-espresso-ink text-base sm:text-lg leading-relaxed">
              Applied AI systems, architectural explorations, and engineering projects designed around real-world operational challenges.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by implementation status">
            {(['All', 'Functional Prototype', 'System Design Blueprint'] as const).map(
              (stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => setFilter(stage)}
                  className={`px-3.5 py-2 rounded-md text-xs font-mono border transition-colors cursor-pointer ${
                    filter === stage
                      ? 'bg-espresso text-ivory border-espresso font-semibold'
                      : 'bg-white/60 text-espresso border-espresso/20 hover:bg-white'
                  }`}
                >
                  {stage}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {visibleProjects.map((project, idx) => {
            const Icon = project.icon;
            const isFlagship = Boolean(project.featured);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`editorial-card-ivory rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:border-espresso/35 transition-colors ${
                  isFlagship ? 'lg:col-span-2 border-2 border-espresso/25' : ''
                }`}
              >
                <div className="space-y-5">
                  {/* Card Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-espresso text-mustard flex items-center justify-center shrink-0">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-terracotta-ink block">
                          {project.subtitle}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-espresso leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 px-3 py-1 text-xs font-mono rounded-full border ${
                        project.status === 'Functional Prototype'
                          ? 'bg-sage/45 text-espresso border-espresso/20'
                          : 'bg-mustard/45 text-espresso border-espresso/20'
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Structured Engineering Breakdown */}
                  <div
                    className={`grid gap-4 ${
                      isFlagship ? 'md:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    <div className="p-4 rounded-xl bg-white/70 border border-espresso/12 space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-terracotta-ink block">
                        Business Problem
                      </span>
                      <p className="text-sm text-espresso leading-relaxed">
                        {project.businessProblem}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-white/70 border border-espresso/12 space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-sage-ink block">
                        Engineering Solution
                      </span>
                      <p className="text-sm text-espresso leading-relaxed">
                        {project.engineeringSolution}
                      </p>
                    </div>
                  </div>

                  {/* Flagship Extras: Implemented Capabilities + Implementation Architecture Diagram */}
                  {isFlagship && (
                    <div className="grid md:grid-cols-12 gap-5 pt-2">
                      <div className="md:col-span-6 p-4 rounded-xl bg-espresso text-ivory space-y-3">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-mustard block">
                          Implemented Capabilities (Code-Verified)
                        </span>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-ivory/88">
                          {legalCapabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2">
                              <CheckCircle2
                                size={14}
                                className="text-sage shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="md:col-span-6 p-4 rounded-xl bg-espresso text-ivory space-y-2.5 overflow-x-auto">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-sage block">
                          Implementation Architecture
                        </span>
                        <pre className="text-[11px] font-mono text-ivory/90 leading-relaxed whitespace-pre">
{`PDF / Mock Import ──► PyPDFLoader + Splitter (500/50)
                            │
              ┌─────────────┴─────────────┐
              ▼                           ▼
     SQLite + BM25Okapi          FAISS IndexFlatL2
              └─────────────┬─────────────┘
                            ▼
                Reciprocal Rank Fusion (k=60)
                            │
                            ▼
           CrossEncoder / gpt-4o-mini Rerank
                            │
                            ▼
        gpt-4o-mini (temp 0.1) ──► DocumentReader`}
                        </pre>
                      </div>
                    </div>
                  )}

                  {/* Architecture, Decisions & Limitations */}
                  <div className="space-y-2.5 text-xs sm:text-sm text-espresso-ink">
                    {!isFlagship && (
                      <p>
                        <strong className="text-espresso">Architecture: </strong>
                        {project.architectureSummary}
                      </p>
                    )}
                    <p>
                      <strong className="text-espresso">Key Engineering Decisions: </strong>
                      {project.keyDecisions}
                    </p>
                    <p className="flex items-start gap-2 bg-cherry/10 border border-cherry/25 rounded-lg p-3 text-espresso">
                      <ShieldAlert
                        size={15}
                        className="text-cherry shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong>Limitations &amp; Enterprise Considerations: </strong>
                        {project.limitations}
                      </span>
                    </p>
                  </div>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[11px] font-mono rounded bg-espresso/6 border border-espresso/12 text-espresso"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-5 mt-6 border-t border-espresso/12 flex flex-wrap items-center gap-2.5">
                  {project.links && (
                    <>
                      <Link
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold rounded-md bg-terracotta text-espresso hover:bg-mustard transition-colors"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Live Demonstration</span>
                      </Link>
                      <Link
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium rounded-md bg-white/80 hover:bg-white text-espresso border border-espresso/20 transition-colors"
                      >
                        <FaGithub size={14} aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </Link>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-espresso text-ivory hover:bg-walnut transition-colors cursor-pointer group"
                  >
                    <span>
                      {project.status === 'System Design Blueprint'
                        ? 'Inspect System Design Blueprint'
                        : 'Technical Case Study'}
                    </span>
                    <ArrowRight
                      size={15}
                      className="group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>

                  {isFlagship && (
                    <Link
                      href="#evaluation"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-md bg-sage/45 text-espresso border border-espresso/20 hover:bg-sage/70 transition-colors"
                    >
                      <BarChart3 size={15} aria-hidden="true" />
                      <span>View Evaluation Dashboard</span>
                    </Link>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <CaseStudiesModal
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}

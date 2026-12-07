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
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Link from 'next/link';
import CaseStudiesModal from './CaseStudiesModal';

type ProjectClassification = 'Prototype' | 'Proposed Concept';

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  classification: ProjectClassification;
  description: string;
  tags: string[];
  icon: typeof Search;
  links?: {
    demo: string;
    github: string;
  };
}

const projects: ProjectItem[] = [
  {
    id: 'resume-screener',
    title: 'AI Resume Screener',
    subtitle: 'Semantic Candidate Ranking',
    classification: 'Prototype',
    description:
      'Prototype candidate ranking application using Sentence-Transformers (all-MiniLM-L6-v2) and cosine similarity to score uploaded PDF resumes against job descriptions.',
    tags: ['Python', 'FastAPI', 'Sentence-Transformers', 'Angular 18', 'scikit-learn', 'pypdf'],
    icon: Search,
    links: {
      demo: 'https://ai-resume-screener-red-six.vercel.app/',
      github: 'https://github.com/chandratej0510/ai-resume-screener',
    },
  },
  {
    id: 'career-os',
    title: 'AI Career Intelligence Platform',
    subtitle: 'Application Tracking & NLP Matcher',
    classification: 'Prototype',
    description:
      'Prototype career tracking dashboard combining an Angular 19 drag-and-drop Kanban UI and Chart.js analytics with a FastAPI microservice for NLP skill extraction and resume matching.',
    tags: ['Angular 19', 'TypeScript', 'FastAPI', 'Sentence-Transformers', 'Chart.js', 'Tailwind CSS'],
    icon: Layers,
    links: {
      demo: 'https://ai-career-platform-pink-nine.vercel.app/',
      github: 'https://github.com/chandratej0510/ai-career-platform',
    },
  },
  {
    id: 'legal-copilot',
    title: 'Legal Contract Copilot',
    subtitle: 'Auditable Hybrid RAG Prototype',
    classification: 'Prototype',
    description:
      'Auditable RAG prototype featuring hybrid retrieval (FAISS + BM25 via RRF), click-to-scroll citation highlights, dual local/cloud inference fallback, and simulated connectors.',
    tags: ['FastAPI', 'Next.js 16', 'FAISS', 'BM25 + RRF', 'SQLite', 'OpenAI API', 'Cross-Encoder'],
    icon: Server,
    links: {
      demo: 'https://enterprise-rag-assistant-gules.vercel.app',
      github: 'https://github.com/chandratej0510/enterprise-rag-assistant',
    },
  },
  {
    id: 'gas-station-os',
    title: 'AI Gas Station Operating System',
    subtitle: 'Forecourt Operations Blueprint',
    classification: 'Proposed Concept',
    description:
      'Proposed architectural concept for unifying fuel inventory telemetry, POS alerts, vendor restocking workflows, and human-in-the-loop margin guardrails for independent fuel retailers.',
    tags: ['Proposed Architecture', 'Telemetry Pipelines', 'Human-in-the-Loop', 'Agentic Workflows'],
    icon: Fuel,
  },
];

export default function FeaturedProjects() {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'All' | ProjectClassification>('All');

  const visibleProjects =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.classification === filter);

  return (
    <section
      id="projects"
      className="ivory-sheet py-20 sm:py-24 border-b border-espresso/15"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-espresso/15">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta-ink block">
              Selected Systems &amp; Blueprints
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              Prototypes &amp; Proposed Concepts
            </h2>
            <p className="text-espresso-ink text-base sm:text-lg leading-relaxed">
              Interactive prototypes with source code and live deployments, paired with proposed system concepts—each labeled honestly by implementation stage.
            </p>
          </div>

          {/* Classification Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by stage">
            {(['All', 'Prototype', 'Proposed Concept'] as const).map((stage) => (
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
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {visibleProjects.map((project, idx) => {
            const Icon = project.icon;
            const isPrototype = project.classification === 'Prototype';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="editorial-card-ivory rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:border-espresso/35 transition-colors"
              >
                <div>
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-espresso text-mustard flex items-center justify-center shrink-0">
                        <Icon size={20} aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-terracotta-ink block">
                          {project.subtitle}
                        </span>
                        <h3 className="font-serif text-2xl font-semibold text-espresso leading-snug">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 px-2.5 py-1 text-[11px] font-mono rounded-full border ${
                        isPrototype
                          ? 'bg-sage/45 text-espresso border-espresso/20'
                          : 'bg-mustard/45 text-espresso border-espresso/20'
                      }`}
                    >
                      {project.classification}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-espresso-ink leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Tech Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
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
                <div className="pt-4 border-t border-espresso/12 space-y-2.5">
                  {project.links && (
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-semibold rounded-md bg-terracotta text-espresso hover:bg-mustard transition-colors"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Live Demo</span>
                      </Link>
                      <Link
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium rounded-md bg-white/80 hover:bg-white text-espresso border border-espresso/20 transition-colors"
                      >
                        <FaGithub size={14} aria-hidden="true" />
                        <span>Code</span>
                      </Link>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-md bg-espresso text-ivory hover:bg-walnut transition-colors cursor-pointer group"
                  >
                    <span>
                      {isPrototype
                        ? 'View Architecture & Case Study'
                        : 'Inspect Proposed Concept Blueprint'}
                    </span>
                    <ArrowRight
                      size={15}
                      className="group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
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

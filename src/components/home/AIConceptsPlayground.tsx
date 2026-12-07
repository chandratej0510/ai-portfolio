'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Search, Database, Bot, ArrowRight } from 'lucide-react';

const concepts = [
  {
    id: 'embeddings',
    title: 'Embeddings & Vectors',
    icon: Brain,
    description:
      'Transforming unstructured text into dense numerical vectors so retrieval systems can match intent rather than exact keywords.',
    note: 'Used in AI Resume Screener & Legal Contract Copilot via Sentence-Transformers.',
  },
  {
    id: 'cosine',
    title: 'Cosine Similarity',
    icon: Search,
    description:
      'Measuring the angular proximity between two embedding vectors in high-dimensional space to rank semantic relevance.',
    note: 'Interactive angle demonstration below — adjust the query vector alignment.',
  },
  {
    id: 'rag',
    title: 'Hybrid RAG + RRF',
    icon: Database,
    description:
      'Combining dense semantic vectors with exact lexical BM25 retrieval via Reciprocal Rank Fusion so exact clauses are never lost.',
    note: 'Core retrieval pattern inside Legal Contract Copilot.',
  },
  {
    id: 'agents',
    title: 'Stateful AI Agents',
    icon: Bot,
    description:
      'Graph-based agent loops that plan steps, invoke external tools with typed schemas, and enforce fallback paths when tools fail.',
    note: 'Patterned with LangGraph and deterministic validation checks.',
  },
];

export default function AIConceptsPlayground() {
  const [activeConcept, setActiveConcept] = useState(concepts[0].id);
  const [vectorAngle, setVectorAngle] = useState(22);

  const current = concepts.find((c) => c.id === activeConcept) ?? concepts[0];
  const CurrentIcon = current.icon;

  const rad = (vectorAngle * Math.PI) / 180;
  const cosineScore = Math.cos(rad).toFixed(2);
  const targetX = 50 + Math.cos(rad - Math.PI / 4) * 34;
  const targetY = 72 - Math.sin(Math.PI / 4 - rad + 0.35) * 34;

  return (
    <section
      id="ai-concepts"
      className="ivory-sheet py-20 sm:py-24 border-b border-espresso/15"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="mb-12 pb-6 border-b border-espresso/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta-ink block">
              Interactive Primer
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              AI Concepts Playground
            </h2>
            <p className="text-espresso-ink text-base sm:text-lg leading-relaxed">
              Interactive conceptual explanations of the retrieval and agent primitives behind my projects.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-full bg-espresso/8 text-espresso border border-espresso/15 w-fit">
            Interactive Conceptual Demo
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Concept Selector */}
          <div className="min-w-0 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {concepts.map((concept) => {
              const Icon = concept.icon;
              const isSelected = concept.id === activeConcept;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => setActiveConcept(concept.id)}
                  className={`p-5 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-espresso text-ivory border-espresso shadow-lg'
                      : 'editorial-card-ivory text-espresso hover:border-espresso/35'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`p-2 rounded-lg border ${
                          isSelected
                            ? 'bg-terracotta/20 border-terracotta/40 text-mustard'
                            : 'bg-espresso/5 border-espresso/15 text-terracotta-ink'
                        }`}
                      >
                        <Icon size={18} aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-lg font-semibold leading-snug">
                        {concept.title}
                      </h3>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        isSelected ? 'text-ivory/80' : 'text-espresso-ink'
                      }`}
                    >
                      {concept.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Visualization Arena */}
          <div className="min-w-0 lg:col-span-6 bg-espresso text-ivory rounded-2xl border border-ivory/15 p-6 sm:p-8 flex flex-col justify-between min-h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex-1 flex flex-col justify-between gap-6"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-walnut border border-ivory/15 text-mustard">
                    <CurrentIcon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-sage block">
                      Conceptual View
                    </span>
                    <h3 className="font-serif text-2xl font-semibold text-ivory">
                      {current.title}
                    </h3>
                  </div>
                </div>

                {/* Concept Visual */}
                <div className="bg-walnut rounded-xl border border-ivory/12 p-5">
                  {current.id === 'embeddings' && (
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
                      <div className="w-full sm:flex-1 bg-espresso p-3.5 rounded-lg border border-ivory/15 text-center text-ivory">
                        &ldquo;Applied AI Engineer&rdquo;
                      </div>
                      <ArrowRight
                        size={18}
                        className="text-terracotta shrink-0 rotate-90 sm:rotate-0"
                        aria-hidden="true"
                      />
                      <div className="w-full sm:flex-1 bg-espresso p-3.5 rounded-lg border border-sage/40 text-center">
                        <span className="text-sage block">[0.14, -0.38, 0.71, ...]</span>
                        <span className="text-[10px] text-taupe block mt-1">
                          384-d dense vector (illustrative)
                        </span>
                      </div>
                    </div>
                  )}

                  {current.id === 'cosine' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-taupe">Angle θ = {vectorAngle}°</span>
                        <span className="text-sage">cos(θ) ≈ {cosineScore}</span>
                      </div>
                      <svg
                        viewBox="0 0 120 90"
                        className="w-full h-36 bg-espresso rounded-lg border border-ivory/10"
                        role="img"
                        aria-label={`Cosine similarity diagram showing angle ${vectorAngle} degrees with similarity score ${cosineScore}`}
                      >
                        <line x1="20" y1="72" x2="108" y2="72" stroke="rgba(242,232,213,0.18)" strokeWidth="1" />
                        <line x1="20" y1="72" x2="20" y2="12" stroke="rgba(242,232,213,0.18)" strokeWidth="1" />
                        {/* Reference vector */}
                        <line x1="20" y1="72" x2="88" y2="28" stroke="#E8C36A" strokeWidth="2.5" strokeLinecap="round" />
                        {/* Adjustable query vector */}
                        <line
                          x1="20"
                          y1="72"
                          x2={Math.max(30, Math.min(104, targetX))}
                          y2={Math.max(16, Math.min(68, targetY))}
                          stroke="#D17B58"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <text x="86" y="22" fill="#E8C36A" fontSize="6" fontFamily="monospace">
                          Doc
                        </text>
                        <text
                          x={Math.max(30, Math.min(100, targetX))}
                          y={Math.max(14, Math.min(64, targetY - 3))}
                          fill="#D17B58"
                          fontSize="6"
                          fontFamily="monospace"
                        >
                          Query
                        </text>
                      </svg>
                      <label className="flex items-center gap-3 text-xs font-mono text-ivory/85">
                        <span className="shrink-0">Adjust angle:</span>
                        <input
                          type="range"
                          min={0}
                          max={80}
                          value={vectorAngle}
                          onChange={(e) => setVectorAngle(Number(e.target.value))}
                          className="w-full accent-terracotta cursor-pointer"
                        />
                      </label>
                    </div>
                  )}

                  {current.id === 'rag' && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono text-xs text-center">
                      <div className="p-3 rounded-lg bg-espresso border border-ivory/15">
                        <span className="text-taupe block text-[10px]">01</span>
                        <span className="text-ivory">Query</span>
                      </div>
                      <div className="p-3 rounded-lg bg-espresso border border-terracotta/40">
                        <span className="text-terracotta block text-[10px]">02</span>
                        <span className="text-ivory">FAISS + BM25</span>
                      </div>
                      <div className="p-3 rounded-lg bg-espresso border border-mustard/40">
                        <span className="text-mustard block text-[10px]">03</span>
                        <span className="text-ivory">RRF + Rerank</span>
                      </div>
                      <div className="p-3 rounded-lg bg-espresso border border-sage/45">
                        <span className="text-sage block text-[10px]">04</span>
                        <span className="text-ivory">Cited Answer</span>
                      </div>
                    </div>
                  )}

                  {current.id === 'agents' && (
                    <div className="flex flex-col items-center gap-3 font-mono text-xs">
                      <div className="px-4 py-2 rounded-full bg-espresso border border-sage/50 text-sage">
                        Supervisor / Router Node
                      </div>
                      <div className="grid grid-cols-3 gap-2.5 w-full text-center">
                        <div className="p-2.5 rounded-lg bg-espresso border border-ivory/15 text-ivory/85">
                          Retriever Tool
                        </div>
                        <div className="p-2.5 rounded-lg bg-espresso border border-ivory/15 text-ivory/85">
                          Validator Check
                        </div>
                        <div className="p-2.5 rounded-lg bg-espresso border border-ivory/15 text-ivory/85">
                          Fallback Path
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-xs font-mono text-taupe border-t border-ivory/10 pt-3">
                  {current.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

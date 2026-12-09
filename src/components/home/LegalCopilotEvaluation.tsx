'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  Clock,
  FileCode2,
  FlaskConical,
  ShieldAlert,
} from 'lucide-react';

interface EvalMetric {
  name: string;
  status: 'Evaluation pending' | 'Benchmark in progress';
  definition: string;
  measurementPlan: string;
}

const evalMetrics: EvalMetric[] = [
  {
    name: 'Retrieval Recall@5',
    status: 'Evaluation pending',
    definition: 'Share of queries where the ground-truth contract clause appears in the top-5 fused & reranked chunks.',
    measurementPlan: 'Measured by run_eval.py against synthetic NDA/SLA ground-truth spans.',
  },
  {
    name: 'Mean Reciprocal Rank',
    status: 'Evaluation pending',
    definition: 'Average 1/rank of the first relevant clause after RRF (k=60) and reranking.',
    measurementPlan: 'Evaluates whether CrossEncoder / LLM reranking lifts exact clauses to Rank 1.',
  },
  {
    name: 'Citation Accuracy',
    status: 'Evaluation pending',
    definition: 'Percentage of inline [Citation N] markers whose referenced chunk directly supports the claim.',
    measurementPlan: 'Manual audit + span overlap verification against DocumentReader chunk IDs.',
  },
  {
    name: 'Answer Groundedness',
    status: 'Evaluation pending',
    definition: 'Absence of unsupported legal assertions outside retrieved context (and proper refusal on missing info).',
    measurementPlan: 'Verified across missing-info and unsupported-claim scenarios.',
  },
  {
    name: 'P50 Response Latency',
    status: 'Benchmark in progress',
    definition: 'Median end-to-end /api/chat/ response time across hybrid search, rerank, and generation.',
    measurementPlan: 'Captured via backend latency_ms field & external client timer.',
  },
  {
    name: 'P95 Response Latency',
    status: 'Benchmark in progress',
    definition: '95th-percentile tail latency capturing cold-start or cloud API variance.',
    measurementPlan: 'Measured over repeated runs comparing local CPU vs. OpenAI providers.',
  },
  {
    name: 'Average Inference Cost',
    status: 'Evaluation pending',
    definition: 'Estimated per-query token cost for embeddings, cloud reranking, and gpt-4o-mini generation.',
    measurementPlan: 'Computed from OpenAI usage metadata vs. $0 marginal cost in local MiniLM mode.',
  },
  {
    name: 'Fallback Recovery Rate',
    status: 'Evaluation pending',
    definition: 'Rate at which reranker errors degrade to fallback_rerank() and missing keys fail explicitly (HTTP 502).',
    measurementPlan: 'Tested via fault injection (invalid API key & malformed reranker JSON).',
  },
];

const scenarios = [
  {
    scenario: 'Exact clause retrieval',
    sample: '"What is the liability cap under Section 8.2(b) of the Vendor SLA?"',
    target: 'BM25 + FAISS RRF surfaces exact section identifier in top-5 and cites the 12-month fee cap.',
  },
  {
    scenario: 'Semantic paraphrasing',
    sample: '"How long after the NDA ends do secrecy duties still apply?"',
    target: 'Dense embeddings map paraphrased phrasing to the 5-year confidentiality survival clause.',
  },
  {
    scenario: 'Cross-document comparison',
    sample: '"Compare termination notice and governing law between Mutual NDA and Vendor SLA."',
    target: 'Comparison pipeline isolates Delaware vs. California governing law and termination terms without conflation.',
  },
  {
    scenario: 'Ambiguous questions',
    sample: '"What happens if there is a failure?"',
    target: 'Disambiguates uptime service credits (10% monthly cap) from aggregate liability limits with separate citations.',
  },
  {
    scenario: 'Missing information',
    sample: '"What is the GDPR Data Processing Addendum penalty fee in these contracts?"',
    target: 'System prompt enforces explicit abstention when retrieved context lacks GDPR DPA terms.',
  },
  {
    scenario: 'Unsupported claims',
    sample: '"Confirm that the Vendor SLA provides unlimited liability and 24/7 phone credits."',
    target: 'Rejects false user premise and grounds correction in retrieved liability and uptime clauses.',
  },
  {
    scenario: 'Provider failure',
    sample: 'Inject invalid OPENAI_API_KEY or malformed reranker JSON.',
    target: 'RerankerService falls back cleanly to token-overlap scoring; generation returns explicit HTTP 502.',
  },
  {
    scenario: 'Invalid document uploads',
    sample: 'Upload a .txt or non-PDF payload to /api/documents/upload.',
    target: 'FastAPI rejects non-PDF input with HTTP 400 before touching SQLite or FAISS indices.',
  },
];

export default function LegalCopilotEvaluation() {
  const [selectedScenario, setSelectedScenario] = useState(scenarios[0].scenario);
  const currentScenario =
    scenarios.find((s) => s.scenario === selectedScenario) ?? scenarios[0];

  return (
    <section
      id="evaluation"
      className="bg-espresso py-20 sm:py-24 border-b border-ivory/12"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-ivory/12">
          <div className="space-y-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-sage block">
              Evaluation Framework · Flagship System
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              Legal Contract Copilot — Evaluation Dashboard
            </h2>
            <p className="text-ivory/80 text-base sm:text-lg leading-relaxed">
              The upstream repository does not yet include an automated benchmark suite, so I authored a reproducible synthetic evaluation harness (<code className="font-mono text-mustard text-sm">evals/legal-copilot/</code>). All live metric slots remain unmeasured until executed against a running backend—no numbers are fabricated.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-lg bg-walnut border border-mustard/35 shrink-0 w-fit">
            <Clock size={15} className="text-mustard" aria-hidden="true" />
            <span className="text-xs font-mono text-mustard">
              Zero Fabricated Benchmarks
            </span>
          </div>
        </div>

        {/* 8 Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {evalMetrics.map((metric, idx) => (
            <motion.div
              key={metric.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="editorial-card-dark rounded-xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <span className="text-xs font-mono text-taupe block">
                  0{idx + 1} · Target KPI
                </span>
                <h3 className="font-serif text-lg font-semibold text-ivory">
                  {metric.name}
                </h3>
                <span className="inline-block px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-mustard/15 text-mustard border border-mustard/35">
                  {metric.status}
                </span>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-ivory/10 text-xs text-ivory/78 leading-relaxed">
                <p>{metric.definition}</p>
                <p className="font-mono text-[11px] text-taupe">{metric.measurementPlan}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scenarios & Methodology Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* 8 Evaluation Scenarios */}
          <div className="min-w-0 lg:col-span-7 editorial-card-dark rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FlaskConical size={18} className="text-terracotta" aria-hidden="true" />
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ivory">
                  8 Synthetic Evaluation Scenarios
                </h3>
              </div>
              <span className="text-xs font-mono text-sage">evals/legal-copilot/dataset.json</span>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Evaluation test scenarios">
              {scenarios.map((item) => {
                const active = item.scenario === selectedScenario;
                return (
                  <button
                    key={item.scenario}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedScenario(item.scenario)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono border transition-colors cursor-pointer ${
                      active
                        ? 'bg-terracotta text-espresso border-terracotta font-semibold'
                        : 'bg-espresso text-ivory/80 border-ivory/15 hover:border-ivory/35'
                    }`}
                  >
                    {item.scenario}
                  </button>
                );
              })}
            </div>

            <div className="bg-espresso rounded-xl border border-ivory/12 p-5 space-y-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-mustard block mb-1">
                  Test Prompt / Condition
                </span>
                <p className="font-mono text-xs sm:text-sm text-ivory">
                  {currentScenario.sample}
                </p>
              </div>
              <div className="pt-3 border-t border-ivory/10">
                <span className="text-[11px] font-mono uppercase tracking-wider text-sage block mb-1">
                  Expected System Behavior
                </span>
                <p className="text-sm text-ivory/82 leading-relaxed">
                  {currentScenario.target}
                </p>
              </div>
            </div>
          </div>

          {/* Dataset, Methodology & Model Config */}
          <div className="min-w-0 lg:col-span-5 editorial-card-dark rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <FileCode2 size={18} className="text-mustard" aria-hidden="true" />
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ivory">
                Methodology &amp; Test Conditions
              </h3>
            </div>

            <dl className="space-y-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-lg bg-espresso border border-ivory/10">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-mustard mb-1">
                  Synthetic Dataset
                </dt>
                <dd className="text-ivory/80 leading-relaxed">
                  Two synthetic contracts (Mutual NDA &amp; Vendor SLA) with clause-level ground-truth IDs and 8 manually authored evaluation scenarios.
                </dd>
              </div>

              <div className="p-3.5 rounded-lg bg-espresso border border-ivory/10">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-sage mb-1">
                  Model Configuration Under Test
                </dt>
                <dd className="text-ivory/80 leading-relaxed">
                  RecursiveCharacterTextSplitter (500/50) · FAISS IndexFlatL2 + BM25Okapi · RRF (k=60) · CrossEncoder (ms-marco-MiniLM-L-6-v2) / gpt-4o-mini · Generation gpt-4o-mini (temperature=0.1).
                </dd>
              </div>

              <div className="p-3.5 rounded-lg bg-espresso border border-ivory/10">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-terracotta mb-1">
                  Verification Protocol
                </dt>
                <dd className="text-ivory/80 leading-relaxed">
                  <span className="inline-flex items-center gap-1.5">
                    <ClipboardCheck size={14} className="text-sage shrink-0" aria-hidden="true" />
                    <span>run_eval.py measures Recall@5, MRR, and latency via /api/chat/;</span>
                  </span>{' '}
                  groundedness and citation accuracy require human or judge review, and fault scenarios use isolated test keys.
                </dd>
              </div>
            </dl>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-taupe">
              <ShieldAlert size={14} className="text-mustard shrink-0" aria-hidden="true" />
              <span>&ldquo;Hallucinations are not a feature.&rdquo;</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

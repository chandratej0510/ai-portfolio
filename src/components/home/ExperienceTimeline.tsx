'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';

interface ExperienceEntry {
  role: string;
  company: string;
  date: string;
  type: 'work' | 'education';
  current?: boolean;
  businessContext: string;
  responsibilities: string;
  implementation: string;
  outcomes: string;
  tech: string[];
}

const experiences: ExperienceEntry[] = [
  {
    role: 'Generative AI Engineer (Data Scientist)',
    company: 'JPMorgan Chase & Co.',
    date: 'Aug 2025 – Present',
    type: 'work',
    current: true,
    businessContext:
      'High-volume banking transaction analysis and credit risk evaluation workflows previously required manual data lookups and slower review cycles.',
    responsibilities:
      'Engineered natural-language retrieval systems and multi-agent LLM workflows for transaction querying and automated credit risk assessment.',
    implementation:
      'Built a RAG pipeline using LangChain and LangGraph paired with OpenAI embeddings, Pinecone semantic search, FastAPI services, AWS Lambda, and n8n automation.',
    outcomes:
      'Processed natural-language queries across 500K+ banking transactions, reducing manual retrieval time by 60%, improving credit risk assessment accuracy from 73% to 92%, and cutting hallucination rate by 40%.',
    tech: ['LangChain', 'LangGraph', 'Pinecone', 'AWS Lambda', 'FastAPI', 'OpenAI APIs', 'n8n'],
  },
  {
    role: 'M.S. in Computer Science',
    company: 'University of North Texas',
    date: 'Graduation: May 2026',
    type: 'education',
    businessContext:
      'Formal graduate specialization strengthening foundations in distributed systems, information retrieval, and applied machine learning.',
    responsibilities:
      'Completed advanced coursework and hands-on AI systems engineering research alongside applied prototypes.',
    implementation:
      'Built and open-sourced hybrid RAG, semantic matching, and containerized FastAPI/Next.js/Angular systems.',
    outcomes:
      'Degree completion targeted May 2026, integrating systems fundamentals directly into production-oriented AI architectures.',
    tech: ['Computer Science', 'Applied AI', 'Distributed Systems'],
  },
  {
    role: 'Associate Data Scientist (ML Engineer)',
    company: 'Johnson & Johnson',
    date: 'June 2022 – July 2024',
    type: 'work',
    businessContext:
      'Healthcare operations required reliable patient readmission forecasting and faster iteration from exploratory models to containerized inference endpoints.',
    responsibilities:
      'Developed predictive ensemble models, automated end-to-end training pipelines, and containerized real-time inference services.',
    implementation:
      'Trained XGBoost and Random Forest ensembles orchestrated via Apache Airflow and scikit-learn, tracked with MLflow, and deployed in Docker containers on AWS EKS using Terraform.',
    outcomes:
      'Achieved 87% readmission prediction accuracy, reduced model development cycle time from 6 weeks to 2 weeks, and served 5K+ daily predictions at <200ms latency.',
    tech: ['XGBoost', 'Apache Airflow', 'Docker', 'AWS EKS', 'Terraform', 'MLflow', 'Scikit-learn'],
  },
  {
    role: 'Data Science Intern',
    company: 'Johnson & Johnson',
    date: 'Jan 2022 – June 2022',
    type: 'work',
    businessContext:
      'Early-stage healthcare analytics and supply chain optimization initiatives required structured data exploration and baseline predictive modeling.',
    responsibilities:
      'Conducted exploratory data analysis, engineered predictive features, and supported baseline model benchmarking.',
    implementation:
      'Built reproducible Python and SQL feature-engineering notebooks and baseline evaluation scripts for downstream ML teams.',
    outcomes:
      'Delivered validated datasets and baseline benchmarks supporting production predictive healthcare and supply chain modeling.',
    tech: ['EDA', 'Feature Engineering', 'Python', 'SQL', 'Data Science'],
  },
];

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="bg-walnut py-20 sm:py-24 border-b border-ivory/12"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-5xl">
        <div className="mb-14 pb-6 border-b border-ivory/12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-mustard block">
              Track Record · 3.5+ Years
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory tracking-tight">
              Experience &amp; Education
            </h2>
          </div>
          <p className="text-sm sm:text-base text-ivory/78 max-w-md">
            Structured breakdown of business context, engineering execution, and verified outcomes across enterprise and academic roles.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-3 md:left-6 top-2 bottom-2 w-px bg-ivory/18"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${exp.date}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative pl-10 md:pl-16"
              >
                <div
                  aria-hidden="true"
                  className={`absolute left-[7px] md:left-[19px] top-6 w-3 h-3 rounded-full border-2 ${
                    exp.current
                      ? 'bg-terracotta border-mustard'
                      : exp.type === 'education'
                      ? 'bg-sage border-espresso'
                      : 'bg-espresso border-ivory/45'
                  }`}
                />

                <div className="bg-espresso rounded-2xl p-6 sm:p-7 border border-ivory/12 hover:border-ivory/25 transition-colors space-y-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ivory">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-sm text-ivory/85 font-medium">
                        {exp.type === 'education' ? (
                          <GraduationCap size={16} className="text-sage shrink-0" aria-hidden="true" />
                        ) : (
                          <Briefcase size={16} className="text-terracotta shrink-0" aria-hidden="true" />
                        )}
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 text-xs font-mono text-mustard bg-walnut px-3 py-1.5 rounded-full border border-ivory/12 w-fit">
                      <Calendar size={13} aria-hidden="true" />
                      <span>{exp.date}</span>
                    </div>
                  </div>

                  {/* Structured Role Grid */}
                  <dl className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm">
                    <div className="p-3.5 rounded-xl bg-walnut/55 border border-ivory/10">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-taupe mb-1">
                        Business Context
                      </dt>
                      <dd className="text-ivory/82 leading-relaxed">{exp.businessContext}</dd>
                    </div>

                    <div className="p-3.5 rounded-xl bg-walnut/55 border border-ivory/10">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-mustard mb-1">
                        Engineering Responsibilities
                      </dt>
                      <dd className="text-ivory/82 leading-relaxed">{exp.responsibilities}</dd>
                    </div>

                    <div className="p-3.5 rounded-xl bg-walnut/55 border border-ivory/10">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-terracotta mb-1">
                        Technical Implementation
                      </dt>
                      <dd className="text-ivory/82 leading-relaxed">{exp.implementation}</dd>
                    </div>

                    <div className="p-3.5 rounded-xl bg-walnut/55 border border-sage/25">
                      <dt className="font-mono text-[10px] uppercase tracking-wider text-sage mb-1">
                        Measurable Outcomes
                      </dt>
                      <dd className="text-ivory/88 leading-relaxed">{exp.outcomes}</dd>
                    </div>
                  </dl>

                  <div>
                    <span className="sr-only">Technology Stack:</span>
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-mono rounded bg-walnut border border-ivory/12 text-ivory/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

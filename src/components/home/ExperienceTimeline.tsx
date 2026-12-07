'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, GraduationCap } from 'lucide-react';

const experiences = [
  {
    role: 'Generative AI Engineer (Data Scientist)',
    company: 'JPMorgan Chase & Co.',
    date: 'Aug 2025 – Present',
    type: 'work',
    description:
      'Engineered a RAG system using LangChain and LangGraph to process natural language queries across 500K+ banking transactions, reducing manual data retrieval time by 60%. Designed multi-agent LLM workflows for automated credit risk assessment, improving accuracy from 73% to 92%. Deployed OpenAI embeddings with Pinecone semantic search, cutting hallucination rate by 40%.',
    tech: ['LangChain', 'LangGraph', 'Pinecone', 'AWS Lambda', 'FastAPI', 'OpenAI APIs', 'n8n'],
    current: true,
  },
  {
    role: 'M.S. in Computer Science',
    company: 'University of North Texas',
    date: 'Graduation: May 2026',
    type: 'education',
    description:
      'Graduate studies in Computer Science focusing on Applied AI systems, distributed architectures, and production machine learning workflows.',
    tech: ['Computer Science', 'Applied AI', 'Distributed Systems'],
    current: false,
  },
  {
    role: 'Associate Data Scientist (ML Engineer)',
    company: 'Johnson & Johnson',
    date: 'June 2022 – July 2024',
    type: 'work',
    description:
      'Developed ensemble ML models (XGBoost, Random Forest) achieving 87% accuracy in readmission prediction. Built end-to-end ML pipelines using Apache Airflow and scikit-learn, cutting model development time from 6 weeks to 2 weeks. Containerized inference services with Docker and deployed on AWS EKS, serving 5K+ daily predictions at <200ms latency.',
    tech: ['XGBoost', 'Apache Airflow', 'Docker', 'AWS EKS', 'Terraform', 'MLflow', 'Scikit-learn'],
    current: false,
  },
  {
    role: 'Data Science Intern',
    company: 'Johnson & Johnson',
    date: 'Jan 2022 – June 2022',
    type: 'work',
    description:
      'Performed extensive EDA, feature engineering, and assisted in building baseline models for predictive healthcare analytics and supply chain optimization.',
    tech: ['EDA', 'Feature Engineering', 'Python', 'SQL', 'Data Science'],
    current: false,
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
          <p className="text-sm sm:text-base text-ivory/75 max-w-md">
            Building applied AI, data pipelines, and production ML workflows alongside graduate Computer Science studies.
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

                <div className="bg-espresso rounded-2xl p-6 sm:p-7 border border-ivory/12 hover:border-ivory/25 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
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

                  <p className="text-sm sm:text-base text-ivory/80 leading-relaxed mb-5">
                    {exp.description}
                  </p>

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
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

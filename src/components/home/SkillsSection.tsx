'use client';

import { motion } from 'framer-motion';
import { Cpu, Database, Layout, Network, Server, Cloud } from 'lucide-react';

const skillCategories = [
  {
    title: 'GenAI & LLMs',
    icon: Cpu,
    skills: ['OpenAI APIs', 'LangChain', 'LangGraph', 'CrewAI', 'Hugging Face', 'RAG Architectures', 'MCP'],
  },
  {
    title: 'ML & Data Science',
    icon: Network,
    skills: ['Scikit-learn', 'TensorFlow', 'PyTorch', 'XGBoost', 'Statistical Modeling', 'A/B Testing', 'EDA'],
  },
  {
    title: 'Data Engineering & Vector DBs',
    icon: Database,
    skills: ['Python', 'SQL', 'PySpark', 'Snowflake', 'FAISS', 'Pinecone', 'Milvus', 'Chroma'],
  },
  {
    title: 'MLOps & Automation',
    icon: Server,
    skills: ['MLflow', 'Airflow', 'Kubernetes', 'Docker', 'Terraform', 'FastAPI', 'GitHub Actions', 'n8n'],
  },
  {
    title: 'Cloud Platforms',
    icon: Cloud,
    skills: ['AWS (S3, Lambda, EKS, SageMaker)', 'Azure (Azure ML, AKS)', 'GCP (Vertex AI)'],
  },
  {
    title: 'Frontend & Analytics',
    icon: Layout,
    skills: ['Angular', 'Next.js', 'React', 'TypeScript', 'Tableau', 'Power BI', 'Plotly'],
  },
];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="ivory-sheet py-20 sm:py-24 border-b border-espresso/15"
    >
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="mb-12 pb-6 border-b border-espresso/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-terracotta-ink block">
              Engineering Toolkit
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso tracking-tight">
              Technical Skillset
            </h2>
          </div>
          <p className="text-espresso-ink text-base sm:text-lg max-w-xl">
            Core languages, frameworks, retrieval engines, and cloud platforms used across engineering and prototype builds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="editorial-card-ivory rounded-2xl p-6 hover:border-espresso/35 transition-colors"
              >
                <div className="flex items-center gap-3 mb-5 pb-3.5 border-b border-espresso/12">
                  <div className="p-2 rounded-lg bg-espresso text-mustard">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-espresso">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-mono rounded-md bg-white/75 border border-espresso/15 text-espresso"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

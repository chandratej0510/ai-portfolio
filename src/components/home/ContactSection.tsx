'use client';

import { motion } from 'framer-motion';
import { Mail, FileText, ArrowUpRight, Globe } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Link from 'next/link';

const RESUME_URL =
  'https://drive.google.com/file/d/1TAipxeXEudpAKmH-BqfdZ1PrE7VlVywh/view?usp=drive_link';

export default function ContactSection() {
  return (
    <section id="contact" className="bg-espresso py-20 sm:py-24">
      <div className="container mx-auto px-5 sm:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.45 }}
          className="editorial-card-dark rounded-3xl p-8 sm:p-12 md:p-14 text-center space-y-8"
        >
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-[0.22em] text-mustard block">
              Chapter Closing · Deploy Me
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-ivory tracking-tight leading-tight">
              Ready to ship AI that survives contact with production?
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto leading-relaxed">
              Open to Applied AI, Generative AI, Agentic AI, and Forward Deployed Engineering opportunities — focused on translating complex business requirements into reliable AI systems.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:chandratej1947@gmail.com"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold rounded-md bg-terracotta text-espresso hover:bg-mustard transition-colors shadow-sm"
            >
              <Mail size={18} aria-hidden="true" />
              <span>chandratej1947@gmail.com</span>
            </a>

            <Link
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-medium rounded-md bg-espresso text-ivory border border-ivory/25 hover:border-mustard hover:text-mustard transition-colors"
            >
              <FileText size={18} aria-hidden="true" />
              <span>View Résumé</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-ivory/12 flex flex-wrap items-center justify-center gap-6 text-sm text-ivory/80">
            <Link
              href="https://www.linkedin.com/in/chandratej007/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-mustard transition-colors"
            >
              <FaLinkedin size={18} aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>

            <Link
              href="https://github.com/chandratej0510"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-mustard transition-colors"
            >
              <FaGithub size={18} aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>

            <Link
              href="https://chandratej.com"
              className="inline-flex items-center gap-2 hover:text-mustard transition-colors"
            >
              <Globe size={17} aria-hidden="true" />
              <span>chandratej.com</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, FileText } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const RESUME_URL =
  'https://drive.google.com/file/d/1TAipxeXEudpAKmH-BqfdZ1PrE7VlVywh/view?usp=drive_link';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-espresso pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle warm editorial ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[34rem] h-[34rem] rounded-full bg-terracotta/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[28rem] h-[28rem] rounded-full bg-mustard/8 blur-[120px]"
      />

      <div className="container mx-auto px-5 sm:px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="min-w-0 lg:col-span-7 flex flex-col space-y-6"
          >
            {/* Chapter Eyebrow */}
            <div className="inline-flex items-center gap-3 w-fit">
              <span className="h-px w-8 bg-terracotta" aria-hidden="true" />
              <span className="text-xs font-mono uppercase tracking-[0.22em] text-mustard">
                THE FDE CHRONICLES — CHAPTER 01
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-5">
              <h1 className="font-serif text-[clamp(2.35rem,1.2rem+3.05vw,3.95rem)] font-semibold tracking-tight text-ivory leading-[1.08]">
                Everyone wants AI.
                <br />
                <span className="italic text-terracotta">
                  Someone has to deploy it.
                </span>
              </h1>

              {/* Identity & Positioning */}
              <div className="pt-2 space-y-2.5 border-l-2 border-sage/60 pl-4">
                <p className="font-serif text-xl sm:text-2xl font-medium text-ivory">
                  Chandra Teja Akkala
                </p>
                <p className="text-sm sm:text-base text-mustard font-medium">
                  Applied AI Engineer | Agentic Systems &amp; Forward Deployed Engineering
                </p>
                <p className="text-sm sm:text-base text-ivory/82 leading-relaxed max-w-2xl">
                  Building grounded AI systems, reliable agentic workflows, and enterprise integrations that bridge the gap between AI capabilities and real-world business problems.
                </p>
                <p className="font-hand text-2xl text-sage pt-0.5">
                  Less hype. More deployment.
                </p>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="#projects"
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold rounded-md bg-terracotta text-espresso hover:bg-mustard transition-colors shadow-sm"
              >
                <span>Explore My Work</span>
                <ArrowRight
                  size={17}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium rounded-md bg-walnut text-ivory border border-ivory/25 hover:border-mustard hover:text-mustard transition-colors"
              >
                <FileText size={17} aria-hidden="true" />
                <span>View Résumé</span>
              </Link>

              <div className="flex items-center gap-2.5 sm:ml-2">
                <Link
                  href="https://github.com/chandratej0510"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-walnut border border-ivory/18 text-ivory/80 hover:text-mustard hover:border-mustard transition-colors"
                >
                  <FaGithub size={19} aria-hidden="true" />
                </Link>
                <Link
                  href="https://www.linkedin.com/in/chandratej007/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-walnut border border-ivory/18 text-ivory/80 hover:text-mustard hover:border-mustard transition-colors"
                >
                  <FaLinkedin size={19} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Subtle editorial colophon note */}
            <div className="pt-4 border-t border-ivory/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-taupe">
              <span>3.5+ Years Engineering</span>
              <span aria-hidden="true">·</span>
              <span>Hybrid RAG &amp; Agentic Workflows</span>
              <span aria-hidden="true">·</span>
              <span>FastAPI, Next.js &amp; Cloud Integrations</span>
            </div>
          </motion.div>

          {/* Right Editorial Illustration Plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="min-w-0 lg:col-span-5"
          >
            <figure className="relative max-w-md mx-auto lg:ml-auto">
              <div className="rounded-2xl p-2.5 bg-walnut border border-ivory/18 shadow-2xl">
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden border border-ivory/12 bg-espresso">
                  <Image
                    src="/illustrations/hero-workspace.jpg"
                    alt="Warm editorial illustration of Chandra working late at a walnut desk with an espresso mug, sage plant, tungsten lamp, and system architecture diagram on screen"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="pt-3 pb-1 px-2 flex items-center justify-between gap-3 text-xs font-mono text-taupe">
                  <span>FIG. 01 — DEPLOYMENT DESK</span>
                  <span className="font-hand text-base text-mustard">
                    The demo worked. Now comes the engineering.
                  </span>
                </figcaption>
              </div>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

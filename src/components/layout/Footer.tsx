import Link from 'next/link';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-ivory/12 bg-walnut/70 py-12">
      <div className="container mx-auto px-5 sm:px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-ivory/10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="font-serif italic text-mustard font-semibold text-lg">FDE</span>
              <span className="text-taupe" aria-hidden="true">·</span>
              <span className="font-serif font-semibold text-ivory text-lg tracking-tight">
                The FDE Chronicles
              </span>
            </div>
            <p className="text-sm text-taupe">
              Chandra Teja Akkala — Applied AI Engineer · Less hype. More deployment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-ivory/80">
            <a
              href="mailto:chandratej1947@gmail.com"
              className="inline-flex items-center gap-2 hover:text-mustard transition-colors"
            >
              <Mail size={15} aria-hidden="true" />
              <span>chandratej1947@gmail.com</span>
            </a>
            <Link
              href="https://github.com/chandratej0510"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-mustard transition-colors"
            >
              <FaGithub size={15} aria-hidden="true" />
              <span>GitHub</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/chandratej007/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-mustard transition-colors"
            >
              <FaLinkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </Link>
            <Link
              href="https://chandratej.com"
              className="inline-flex items-center gap-2 hover:text-mustard transition-colors"
            >
              <Globe size={15} aria-hidden="true" />
              <span>chandratej.com</span>
            </Link>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-taupe">
          <span>&copy; {new Date().getFullYear()} Chandra Teja Akkala · The FDE Chronicles</span>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="#home" className="hover:text-ivory transition-colors">
              Chapter 01
            </Link>
            <Link href="#reality" className="hover:text-ivory transition-colors">
              The Reality
            </Link>
            <Link href="#fde-lifecycle" className="hover:text-ivory transition-colors">
              Approach
            </Link>
            <Link href="#engineering-evolution" className="hover:text-ivory transition-colors">
              Engineering Evolution
            </Link>
            <Link href="#projects" className="hover:text-ivory transition-colors">
              Work
            </Link>
            <Link href="#contact" className="hover:text-ivory transition-colors">
              Deploy Me
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

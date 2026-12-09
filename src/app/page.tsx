import Hero from '@/components/home/Hero';
import CredentialsStrip from '@/components/home/CredentialsStrip';
import RealityComic from '@/components/home/RealityComic';
import FdeLifecycle from '@/components/home/FdeLifecycle';
import FdeLoadingSection from '@/components/home/FdeLoadingSection';
import AISystemsDashboard from '@/components/home/AISystemsDashboard';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import LegalCopilotEvaluation from '@/components/home/LegalCopilotEvaluation';
import ArchitectureGallery from '@/components/home/ArchitectureGallery';
import AIConceptsPlayground from '@/components/home/AIConceptsPlayground';
import ExperienceTimeline from '@/components/home/ExperienceTimeline';
import SkillsSection from '@/components/home/SkillsSection';
import CurrentlyBuilding from '@/components/home/CurrentlyBuilding';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <CredentialsStrip />
      <RealityComic />
      <FdeLifecycle />
      <FdeLoadingSection />
      <AISystemsDashboard />
      <FeaturedProjects />
      <LegalCopilotEvaluation />
      <ArchitectureGallery />
      <AIConceptsPlayground />
      <ExperienceTimeline />
      <SkillsSection />
      <CurrentlyBuilding />
      <ContactSection />
    </div>
  );
}

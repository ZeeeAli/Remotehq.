import Header from '../../components/feature/Header';
import HeroSection from '../../components/feature/HeroSection';
import WorkflowSection from './components/WorkflowSection';
import SkillsSection from './components/SkillsSection';
import FeaturedJobsSection from './components/FeaturedJobsSection';
import TestimonialsSection from './components/TestimonialsSection';
import NewsletterSection from '../home/components/NewsLetterSection';

export default function Home() {

  // Show admin panel for development - you can remove this or add admin role check

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <WorkflowSection />
      <SkillsSection />
      <FeaturedJobsSection />
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}
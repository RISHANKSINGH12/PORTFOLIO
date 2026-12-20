import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { FluidCursor } from './components/FluidCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { SkillsMatrix } from './components/SkillsMatrix';
import { StackMarquee } from './components/StackMarquee';
import {
  useParallaxLayers,
  usePrefersReducedMotion,
  useScrollProgress,
} from './hooks/useMotionEffects';

export default function App() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const scrollProgress = useScrollProgress();
  useParallaxLayers(!prefersReducedMotion);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      {/* Custom Fluid Cursor (desktop pointers only, respects reduced motion) */}
      <FluidCursor enabled={!prefersReducedMotion} />

      {/* Top Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-light-surface-container-high pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-light-secondary origin-left"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </div>

      <Header />

      <main className="overflow-x-clip">
        <HeroSection />
        <StackMarquee />
        <ProjectShowcase />
        <SkillsMatrix />
        <CredentialsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

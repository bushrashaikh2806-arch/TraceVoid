import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { EvidenceSection } from './components/EvidenceSection';
import { ImpactSection } from './components/ImpactSection';
import { SolutionSection } from './components/SolutionSection';
import { WorkflowSection } from './components/WorkflowSection';
import { FeaturesSection } from './components/FeaturesSection';
import { TechStackSection } from './components/TechStackSection';
import { WhySection } from './components/WhySection';
import { TeamSection } from './components/TeamSection';
import { FinalCTASection } from './components/FinalCTASection';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#08060d] text-slate-100">
      <a
        href="#problem"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-pink-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-zinc-950"
      >
        Skip to presentation content
      </a>

      <Navbar />

      <main>
        {/* 1. Introduction (Hero) */}
        <HeroSection />
        {/* 2. Problem */}
        <ProblemSection />
        {/* 3. Real-World Evidence, Industry Stats & Sample Reports */}
        <EvidenceSection />
        {/* 4. Impact */}
        <ImpactSection />
        {/* 5. Our Solution */}
        <SolutionSection />
        {/* 6. How It Works */}
        <WorkflowSection />
        {/* 7. Features */}
        <FeaturesSection />
        {/* 8. Technology Stack */}
        <TechStackSection />
        {/* 9. Why TRACEVOID */}
        <WhySection />
        {/* 10. Our Team */}
        <TeamSection />
        {/* 11. Final Section — Single Live Website Button */}
        <FinalCTASection />
      </main>
    </div>
  );
}

export default App;

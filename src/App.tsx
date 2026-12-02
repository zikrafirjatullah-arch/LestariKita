import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FiveREducationSection } from './components/FiveREducationSection';
import { UpcyclingSection } from './components/UpcyclingSection';
import { ImpactCalculatorSection } from './components/ImpactCalculatorSection';
import { PledgeSection } from './components/PledgeSection';
import { Footer } from './components/Footer';
import { N8nChatAssistant } from './components/N8nChatAssistant';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAF8] text-[#131B16]">
      <Navbar />
      <main>
        <HeroSection />
        <FiveREducationSection />
        <UpcyclingSection />
        <ImpactCalculatorSection />
        <PledgeSection />
      </main>
      <Footer />
      <N8nChatAssistant />
    </div>
  );
}

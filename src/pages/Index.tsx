import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { StoryStats } from "@/components/landing/StoryStats";
import { Marquee } from "@/components/landing/Marquee";
import { Services } from "@/components/landing/Services";
import { FeatureBlocks } from "@/components/landing/FeatureBlocks";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <StoryStats />
        <Services />
        <FeatureBlocks />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;

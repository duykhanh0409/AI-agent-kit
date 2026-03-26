import { HeroSection } from "@/components/hero-section";
import { PlatformCards } from "@/components/platform-cards";
import { WorkflowDiagram } from "@/components/workflow-diagram";
import { FeatureGrid } from "@/components/feature-grid";
import { QuickStartSection } from "@/components/quick-start-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PlatformCards />
      <WorkflowDiagram />
      <FeatureGrid />
      <QuickStartSection />
    </>
  );
}

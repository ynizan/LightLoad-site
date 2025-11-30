import Hero from "@/components/Hero";
import StatsSection from "@/components/StatsSection";
import ComparisonTable from "@/components/ComparisonTable";
import ExplainerSection from "@/components/ExplainerSection";
import GoogleSection from "@/components/GoogleSection";
import ProcessSteps from "@/components/ProcessSteps";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* Hero with speed comparison */}
      <Hero />

      {/* Speed = Revenue stats */}
      <StatsSection />

      {/* Speed comparison data table */}
      <ComparisonTable />

      {/* Why AI sites are slow */}
      <ExplainerSection />

      {/* Google's Core Web Vitals requirements */}
      <GoogleSection />

      {/* Migration process steps */}
      <ProcessSteps />

      {/* Final CTA */}
      <FinalCTA />

      {/* Footer */}
      <Footer />
    </main>
  );
}

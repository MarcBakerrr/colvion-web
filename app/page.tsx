// ============================================
// COLVION - LANDING PAGE PRINCIPAL
// Robot Sprint 14D™
// ============================================

import {
  Header,
  Hero,
  StorySection,
  ProblemsSection,
  DemandSection,
  RobotflowSection,
  GuaranteeSection,
  ExclusivitySection,
  DeliverablesSection,
  ProcessSection,
  SprintSection,
  RequirementsSection,
  AuditSection,
  FinalCTA,
  PSSection,
  Footer,
  SectionDivider,
} from "@/components";

export default function HomePage() {
  return (
    <>
      <Header />
      
      <main>
        {/* Hero - Propuesta principal */}
        <Hero />
        
        <SectionDivider />
        
        {/* Historia - El problema del día a día */}
        <StorySection />
        
        {/* Problemas - Los 3 síntomas */}
        <ProblemsSection />
        
        <SectionDivider />
        
        {/* Demanda - El verdadero problema */}
        <DemandSection />
        
        {/* RobotFlow - La solución */}
        <RobotflowSection />
        
        {/* Garantía - Los números */}
        <GuaranteeSection />
        
        {/* Exclusividad - 1 empresa por zona */}
        <ExclusivitySection />
        
        {/* Entregables - Qué recibes */}
        <DeliverablesSection />
        
        <SectionDivider />
        
        {/* Proceso - Cómo funciona */}
        <ProcessSection />
        
        {/* Sprint - El producto */}
        <SprintSection />
        
        {/* Requisitos - Filtro de calidad */}
        <RequirementsSection />
        
        {/* Auditoría - Qué incluye */}
        <AuditSection />
        
        {/* CTA Final */}
        <FinalCTA />
        
        {/* Post Scripts */}
        <PSSection />
      </main>
      
      <Footer />
    </>
  );
}

import { PageLayout } from "@/components/layout/PageLayout";
import { Benefits } from "@/components/sections/Benefits";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyUs } from "@/components/sections/WhyUs";

// Ordem das seções da página. Para tirar ou trocar uma seção de lugar, mexa só aqui.
export function App() {
  return (
    <PageLayout>
      <Hero />
      <Benefits />
      <Services />
      <Process />
      <WhyUs />
      <Testimonials />
      <QuoteForm />
      <Faq />
      <FinalCta />
    </PageLayout>
  );
}

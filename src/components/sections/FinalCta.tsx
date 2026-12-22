import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { finalCta } from "@/content/pintura";

export function FinalCta() {
  return (
    <section className="section section--muted final-cta">
      <div className="container">
        <h2>{finalCta.title}</h2>
        <p className="lead">{finalCta.text}</p>
        <WhatsAppButton location="final">{finalCta.button}</WhatsAppButton>
      </div>
    </section>
  );
}

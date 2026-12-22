import { SectionTitle } from "@/components/ui/SectionTitle";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { gallery, galleryIntro } from "@/content/pintura";

/** "Nossos serviços": fotos de acabamentos, agrupadas por tipo de serviço. */
export function Gallery() {
  return (
    <section className="section" id="nossos-servicos">
      <div className="container">
        <SectionTitle title={galleryIntro.title} subtitle={galleryIntro.subtitle} />
        <div className="gallery">
          {gallery.map((group) => (
            <article className="gallery-group" key={group.title}>
              <div className="gallery-text">
                <h3>{group.title}</h3>
                <p className="muted">{group.text}</p>
                <WhatsAppButton location="galeria" message={group.whatsappMessage}>
                  {group.cta}
                </WhatsAppButton>
              </div>
              <ul className={`gallery-photos gallery-photos--${group.photos.length}`}>
                {group.photos.map((photo) => (
                  <li key={photo.src}>
                    <img src={photo.src} alt={photo.alt} width={940} height={788} loading="lazy" />
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

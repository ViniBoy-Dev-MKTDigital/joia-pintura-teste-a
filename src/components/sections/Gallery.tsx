import { SectionTitle } from "@/components/ui/SectionTitle";
import { gallery, galleryIntro } from "@/content/pintura";

const DIR = "/images/servicos";

/** "Nossos serviços": só as fotos. Cada foto tem duas versões (480 e 940 px de largura);
 *  o navegador baixa a menor no celular e a maior no computador. */
export function Gallery() {
  return (
    <section className="section" id="nossos-servicos">
      <div className="container">
        <SectionTitle title={galleryIntro.title} />
        <ul className="gallery">
          {gallery.map((photo) => (
            <li key={photo.name}>
              <img
                src={`${DIR}/${photo.name}-940.webp`}
                srcSet={`${DIR}/${photo.name}-480.webp 480w, ${DIR}/${photo.name}-940.webp 940w`}
                sizes="(max-width: 900px) 50vw, 370px"
                alt={photo.alt}
                width={940}
                height={788}
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

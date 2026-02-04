import Image from "next/image";
import { Container } from "@/components/layout";
import { galleryImages } from "@/data/menu";

export function Gallery() {
  return (
    <section className="py-24 bg-forest-950">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Experience</p>
          <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mb-4">
            Our Space
          </h2>
          <p className="font-body text-lg text-cream-400 max-w-2xl mx-auto">
            Step inside The Oak & Barrel and discover an atmosphere where elegance
            meets warmth.
          </p>
        </div>

        {/* Gallery Grid - Masonry-like layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`
                relative overflow-hidden rounded-xl group
                ${index === 0 ? "col-span-2 row-span-2" : ""}
                ${index === 0 ? "aspect-square" : "aspect-[4/3]"}
              `}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 66vw"
                    : "(max-width: 768px) 50vw, 33vw"
                }
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="font-ui text-sm text-cream-50">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

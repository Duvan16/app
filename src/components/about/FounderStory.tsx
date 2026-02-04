import Image from "next/image";
import { Container } from "@/components/layout";

export function FounderStory() {
  return (
    <section className="py-24 bg-forest-950">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="/images/chef-pepito.webp"
                alt="Chef Pepito Morales"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-copper-500/20 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-copper-500/30 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div>
            <p className="eyebrow mb-4">Our Story</p>
            <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mb-6">
              Meet Pepito Morales
            </h2>

            <div className="space-y-4 font-body text-cream-400 leading-relaxed">
              <p>
                In 2018, Pepito Morales left international finance to pursue his
                dream. Growing up in coastal Spain, he learned from his grandmother
                that food was love, community, and tradition.
              </p>
              <p>
                After dining at the finest establishments from Tokyo to Paris, he
                noticed something missing: a place combining world-class cuisine
                with genuine warmth. A place where every guest felt like family.
              </p>
              <p>
                The Oak & Barrel was born from this vision. The name honors aged
                oak barrels discovered in a forgotten Adelaide winery, now the
                centerpiece of our bar. These barrels represent our philosophy:
                that the best things in life take time, care, and patience.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="mt-8 pl-6 border-l-2 border-copper-500">
              <p className="font-display text-xl text-cream-50 italic">
                &ldquo;Cook with your heart, serve with your soul.&rdquo;
              </p>
              <cite className="block mt-2 font-ui text-sm text-copper-500 not-italic">
                — Pepito Morales, Founder
              </cite>
            </blockquote>
          </div>
        </div>
      </Container>
    </section>
  );
}

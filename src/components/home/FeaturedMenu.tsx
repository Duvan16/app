import Link from "next/link";
import { Container } from "@/components/layout";
import { MenuCard, Button } from "@/components/ui";
import { featuredItems } from "@/data/menu";

export function FeaturedMenu() {
  return (
    <section className="py-24 bg-forest-950">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Culinary Excellence</p>
          <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mb-4">
            Featured Menu
          </h2>
          <p className="font-body text-lg text-cream-400 max-w-2xl mx-auto">
            Discover our chef&apos;s signature creations, crafted with the finest
            ingredients and presented with artistic precision.
          </p>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/menu">
            <Button variant="secondary">View Full Menu</Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}

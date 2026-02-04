import { Container } from "@/components/layout";
import { EventCard } from "@/components/ui";
import { upcomingEvents } from "@/data/menu";

export function Events() {
  return (
    <section className="py-24 bg-forest-900">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Join Us</p>
          <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mb-4">
            Upcoming Events
          </h2>
          <p className="font-body text-lg text-cream-400 max-w-2xl mx-auto">
            Experience more than just a meal. Join us for live music, special
            tastings, and memorable moments.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {upcomingEvents.map((event) => (
            <EventCard key={event.id} {...event} />
          ))}
        </div>
      </Container>
    </section>
  );
}

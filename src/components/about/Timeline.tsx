import { Container } from "@/components/layout";
import { timelineEvents } from "@/data/menu";

export function Timeline() {
  return (
    <section className="py-24 bg-forest-900">
      <Container size="md">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-4">Our Journey</p>
          <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mb-4">
            Milestones
          </h2>
          <p className="font-body text-lg text-cream-400">
            From a dream to a beloved community gathering place
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-forest-700 -translate-x-1/2 hidden sm:block" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={event.year}
                className={`relative flex flex-col sm:flex-row items-center gap-4 sm:gap-8 ${
                  index % 2 === 0 ? "sm:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 ${
                    index % 2 === 0 ? "sm:text-left" : "sm:text-right"
                  }`}
                >
                  <div
                    className={`bg-forest-850 border border-forest-700 rounded-xl p-6 transition-all hover:border-copper-500/50 ${
                      index % 2 === 0 ? "sm:ml-8" : "sm:mr-8"
                    }`}
                  >
                    <h3 className="font-display text-xl text-cream-50 mb-2">
                      {event.title}
                    </h3>
                    <p className="font-body text-sm text-cream-400">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Year Marker */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-forest-850 border-2 border-copper-500 flex items-center justify-center">
                    <span className="font-ui text-sm font-medium text-copper-500">
                      {event.year}
                    </span>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden sm:block" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import Image from "next/image";
import { Button } from "@/components/ui";
import { Container } from "@/components/layout";

interface HeroProps {
  onReservationClick?: () => void;
}

export function Hero({ onReservationClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-private-dining.webp"
          alt="Restaurant ambient interior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* Dark Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/50 to-forest-950/90" />
      </div>

      {/* Decorative Element - Floating Leaf */}
      <div className="absolute top-1/4 right-[15%] hidden lg:block animate-float">
        <svg
          className="w-24 h-24 text-copper-500/30"
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          <path d="M50 5C50 5 20 25 20 55C20 75 30 90 50 95C70 90 80 75 80 55C80 25 50 5 50 5Z" />
        </svg>
      </div>

      {/* Content */}
      <Container className="relative z-10 text-center py-32">
        {/* Eyebrow */}
        <p className="eyebrow mb-6 animate-fade-in-down" style={{ animationDelay: "0.1s" }}>
          Premium Dining Experience
        </p>

        {/* Headline */}
        <h1
          className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream-50 max-w-4xl mx-auto mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          Delicious food &<br />
          wonderful eating experience
        </h1>

        {/* Subheadline */}
        <p
          className="font-body text-lg sm:text-xl text-cream-400 max-w-2xl mx-auto mb-10 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          We serve food, harmony, & laughter since 2018
        </p>

        {/* CTA Button */}
        <div
          className="animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <Button size="lg" onClick={onReservationClick}>
            Book a Table
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce"
          style={{ animationDelay: "1s" }}
        >
          <svg
            className="w-6 h-6 text-cream-400"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </Container>
    </section>
  );
}

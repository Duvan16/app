"use client";

import { useState } from "react";
import Image from "next/image";
import { Header, Footer, Container } from "@/components/layout";
import { FounderStory, Timeline, Gallery } from "@/components/about";
import { ReservationModal } from "@/components/home";

export default function AboutPage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <>
      <Header onReservationClick={() => setIsReservationOpen(true)} />

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-24 overflow-hidden">
          {/* Background */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero-oak-barrel-bar.webp"
              alt="Oak barrels in our bar"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-forest-950/80" />
          </div>

          <Container className="relative z-10 text-center">
            <p className="eyebrow mb-4">About Us</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-cream-50 mb-6">
              Our Story
            </h1>
            <p className="font-body text-lg text-cream-400 max-w-2xl mx-auto">
              A passion for exceptional cuisine and genuine hospitality, rooted in
              tradition and crafted for the modern palate.
            </p>
          </Container>
        </section>

        <FounderStory />
        <Timeline />
        <Gallery />
      </main>

      <Footer />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </>
  );
}

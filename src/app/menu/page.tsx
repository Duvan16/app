"use client";

import { useState } from "react";
import { Header, Footer, Container } from "@/components/layout";
import { MenuBook } from "@/components/menu";
import { ReservationModal } from "@/components/home";

export default function MenuPage() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <>
      <Header onReservationClick={() => setIsReservationOpen(true)} />

      <main className="pt-24 pb-16 min-h-screen bg-forest-950">
        <Container>
          {/* Page Header */}
          <div className="text-center mb-12">
            <p className="eyebrow mb-4">Explore</p>
            <h1 className="font-display text-4xl sm:text-5xl text-cream-50 mb-4">
              Our Menu
            </h1>
            <p className="font-body text-lg text-cream-400 max-w-2xl mx-auto">
              From carefully sourced ingredients to artful presentation, every dish
              tells a story. Browse our menu book to discover your next favorite.
            </p>
          </div>

          {/* Menu Book */}
          <MenuBook />
        </Container>
      </main>

      <Footer />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </>
  );
}

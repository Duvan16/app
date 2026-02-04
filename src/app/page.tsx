"use client";

import { useState } from "react";
import { Header, Footer } from "@/components/layout";
import { Hero, FeaturedMenu, Events, ReservationModal } from "@/components/home";

export default function Home() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  return (
    <>
      <Header onReservationClick={() => setIsReservationOpen(true)} />

      <main>
        <Hero onReservationClick={() => setIsReservationOpen(true)} />
        <FeaturedMenu />
        <Events />
      </main>

      <Footer />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </>
  );
}

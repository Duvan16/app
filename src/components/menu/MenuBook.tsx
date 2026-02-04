"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { CategoryCover, ItemsList } from "./MenuPage";
import { PageNavigation, ArrowNavigation } from "./PageNavigation";
import { menuSpreads } from "@/data/menu";

export function MenuBook() {
  const [currentSpread, setCurrentSpread] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef(0);

  const totalSpreads = menuSpreads.length;
  const hasPrev = currentSpread > 0;
  const hasNext = currentSpread < totalSpreads - 1;

  const goToSpread = useCallback(
    (index: number) => {
      if (index < 0 || index >= totalSpreads || isFlipping) return;

      const direction = index > currentSpread ? "next" : "prev";
      setFlipDirection(direction);
      setIsFlipping(true);

      setTimeout(() => {
        setCurrentSpread(index);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 400); // Half of animation duration
    },
    [currentSpread, totalSpreads, isFlipping]
  );

  const goNext = useCallback(() => {
    if (hasNext) goToSpread(currentSpread + 1);
  }, [hasNext, currentSpread, goToSpread]);

  const goPrev = useCallback(() => {
    if (hasPrev) goToSpread(currentSpread - 1);
  }, [hasPrev, currentSpread, goToSpread]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        goNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  // Touch/swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const currentSpreadData = menuSpreads[currentSpread];

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Category Navigation */}
      <PageNavigation
        categories={menuSpreads.map((s) => ({ category: s.category, title: s.title }))}
        currentIndex={currentSpread}
        onNavigate={goToSpread}
      />

      {/* Book Container */}
      <div
        ref={bookRef}
        className="relative w-full max-w-5xl mx-auto"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Arrow Navigation */}
        <ArrowNavigation
          onPrev={goPrev}
          onNext={goNext}
          hasPrev={hasPrev}
          hasNext={hasNext}
        />

        {/* The Book */}
        <div className="perspective">
          <div
            className={`
              relative w-full aspect-[16/10] sm:aspect-[16/9]
              bg-forest-900 rounded-xl overflow-hidden
              book-shadow
              ${isFlipping ? (flipDirection === "next" ? "animate-flip-next" : "animate-flip-prev") : ""}
            `}
          >
            {/* Two-page spread */}
            <div className="absolute inset-0 flex">
              {/* Left Page - Category Cover */}
              <div className="w-1/2 h-full relative border-r border-forest-700/50">
                <CategoryCover spread={currentSpreadData} />
                {/* Page edge effect */}
                <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-black/10 to-transparent" />
              </div>

              {/* Right Page - Items List */}
              <div className="w-1/2 h-full relative">
                <ItemsList spread={currentSpreadData} />
                {/* Page edge effect */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/10 to-transparent" />
              </div>
            </div>

            {/* Book binding shadow */}
            <div className="absolute left-1/2 top-0 bottom-0 w-8 -translate-x-1/2 pointer-events-none">
              <div className="h-full w-full bg-gradient-to-r from-transparent via-black/20 to-transparent" />
            </div>
          </div>
        </div>

        {/* Page indicator */}
        <div className="mt-6 text-center">
          <p className="font-ui text-sm text-cream-500">
            {currentSpread + 1} of {totalSpreads}
          </p>
        </div>
      </div>

      {/* Mobile Instructions */}
      <p className="text-center font-ui text-xs text-cream-500 sm:hidden">
        Swipe left or right to turn pages
      </p>

      {/* Desktop Instructions */}
      <p className="text-center font-ui text-xs text-cream-500 hidden sm:block">
        Use arrow keys or click the arrows to navigate
      </p>
    </div>
  );
}

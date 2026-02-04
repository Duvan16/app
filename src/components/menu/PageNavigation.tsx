import { MenuCategory } from "@/types/menu";

interface PageNavigationProps {
  categories: { category: MenuCategory; title: string }[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export function PageNavigation({
  categories,
  currentIndex,
  onNavigate,
}: PageNavigationProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {categories.map((cat, index) => (
        <button
          key={cat.category}
          onClick={() => onNavigate(index)}
          className={`
            px-3 sm:px-4 py-2 rounded-lg font-ui text-xs sm:text-sm font-medium
            transition-all duration-200
            ${
              currentIndex === index
                ? "bg-copper-500 text-cream-50 shadow-glow-copper"
                : "bg-forest-800 text-cream-400 hover:bg-forest-700 hover:text-cream-50"
            }
          `}
        >
          {cat.title}
        </button>
      ))}
    </div>
  );
}

interface ArrowNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function ArrowNavigation({
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: ArrowNavigationProps) {
  return (
    <>
      {/* Previous Arrow */}
      <button
        onClick={onPrev}
        disabled={!hasPrev}
        className={`
          absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20
          w-10 h-10 sm:w-12 sm:h-12 rounded-full
          flex items-center justify-center
          transition-all duration-200
          ${
            hasPrev
              ? "bg-forest-800/80 text-cream-50 hover:bg-copper-500 hover:shadow-glow-copper"
              : "bg-forest-800/40 text-cream-600 cursor-not-allowed"
          }
        `}
        aria-label="Previous page"
      >
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Next Arrow */}
      <button
        onClick={onNext}
        disabled={!hasNext}
        className={`
          absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20
          w-10 h-10 sm:w-12 sm:h-12 rounded-full
          flex items-center justify-center
          transition-all duration-200
          ${
            hasNext
              ? "bg-forest-800/80 text-cream-50 hover:bg-copper-500 hover:shadow-glow-copper"
              : "bg-forest-800/40 text-cream-600 cursor-not-allowed"
          }
        `}
        aria-label="Next page"
      >
        <svg
          className="w-5 h-5 sm:w-6 sm:h-6"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </>
  );
}

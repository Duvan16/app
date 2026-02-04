import Image from "next/image";
import { MenuItem } from "./MenuItem";
import { MenuSpread } from "@/types/menu";

interface MenuPageProps {
  spread: MenuSpread;
  isActive: boolean;
  side: "left" | "right";
}

export function CategoryCover({ spread }: { spread: MenuSpread }) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <Image
        src={spread.coverImage}
        alt={spread.title}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/50 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
        <p className="eyebrow mb-4">{spread.subtitle}</p>
        <h2 className="font-display text-3xl sm:text-4xl text-cream-50">
          {spread.title}
        </h2>
      </div>
    </div>
  );
}

export function ItemsList({ spread }: { spread: MenuSpread }) {
  return (
    <div className="w-full h-full bg-forest-850 p-6 sm:p-8 overflow-y-auto">
      {/* Header */}
      <div className="mb-6 pb-4 border-b border-forest-700">
        <h3 className="font-display text-2xl text-cream-50">{spread.title}</h3>
        <p className="font-body text-sm text-cream-400 mt-1">{spread.subtitle}</p>
      </div>

      {/* Items */}
      <div>
        {spread.items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

export function MenuPage({ spread, isActive, side }: MenuPageProps) {
  return (
    <div
      className={`
        absolute inset-0 w-full h-full
        ${isActive ? "opacity-100" : "opacity-0 pointer-events-none"}
        transition-opacity duration-300
      `}
    >
      {side === "left" ? (
        <CategoryCover spread={spread} />
      ) : (
        <ItemsList spread={spread} />
      )}
    </div>
  );
}

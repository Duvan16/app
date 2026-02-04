import Image from "next/image";
import { Badge } from "./Badge";
import { MenuItem } from "@/types/menu";

interface MenuCardProps {
  item: MenuItem;
  className?: string;
}

export function MenuCard({ item, className = "" }: MenuCardProps) {
  return (
    <article
      className={`
        group relative
        bg-forest-850 border border-forest-700 rounded-xl
        p-4 overflow-hidden
        transition-all duration-300 ease-smooth
        hover:-translate-y-1 hover:shadow-xl hover:border-forest-600
        ${className}
      `}
    >
      {/* Image */}
      {item.image && (
        <div className="relative aspect-[4/3] mb-4 rounded-lg overflow-hidden">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      )}

      {/* Category Badge */}
      <Badge type="category" className="mb-2">
        {item.category}
      </Badge>

      {/* Title */}
      <h3 className="font-display text-xl text-cream-50 mb-1 group-hover:text-copper-400 transition-colors">
        {item.name}
      </h3>

      {/* Description */}
      <p className="font-body text-sm text-cream-400 leading-relaxed mb-3">
        {item.description}
      </p>

      {/* Footer: Badges and Price */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {item.badges?.map((badge) => (
            <Badge key={badge} type={badge}>
              {badge}
            </Badge>
          ))}
        </div>
        <span className="font-ui text-lg font-medium text-cream-50">
          ${item.price.toFixed(2)}
        </span>
      </div>
    </article>
  );
}

interface EventCardProps {
  title: string;
  description: string;
  time: string;
  recurring: string;
  image: string;
  className?: string;
}

export function EventCard({
  title,
  description,
  time,
  recurring,
  image,
  className = "",
}: EventCardProps) {
  return (
    <article
      className={`
        group relative
        bg-forest-850 border border-forest-700 rounded-xl
        overflow-hidden
        transition-all duration-300 ease-smooth
        hover:-translate-y-1 hover:shadow-xl hover:border-forest-600
        ${className}
      `}
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 to-transparent" />

        {/* Time Badge */}
        <div className="absolute bottom-4 left-4 right-4">
          <span className="inline-block px-3 py-1 bg-copper-500 text-cream-50 font-ui text-xs font-medium tracking-wide uppercase rounded">
            {recurring}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-xl text-cream-50 mb-2 group-hover:text-copper-400 transition-colors">
          {title}
        </h3>
        <p className="font-body text-sm text-cream-400 leading-relaxed mb-3">
          {description}
        </p>
        <p className="font-ui text-sm text-copper-400">
          <svg
            className="inline-block w-4 h-4 mr-1 -mt-0.5"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          {time}
        </p>
      </div>
    </article>
  );
}

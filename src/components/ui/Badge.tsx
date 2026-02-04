import { MenuBadge } from "@/types/menu";

interface BadgeProps {
  type: MenuBadge | "category";
  children: React.ReactNode;
  className?: string;
}

const badgeStyles: Record<MenuBadge | "category", string> = {
  signature: "bg-copper-500 text-cream-50",
  premium: "bg-copper-600 text-cream-50",
  spicy: "bg-red-600 text-cream-50",
  vegetarian: "bg-forest-500 text-cream-50",
  new: "bg-forest-400 text-cream-50",
  category: "bg-transparent text-copper-500",
};

export function Badge({ type, children, className = "" }: BadgeProps) {
  if (type === "category") {
    return (
      <span
        className={`
          inline-flex items-center gap-1.5
          font-ui text-xs font-medium tracking-widest uppercase
          text-copper-500
          ${className}
        `}
      >
        <span className="w-1 h-1 rounded-full bg-copper-500" />
        {children}
      </span>
    );
  }

  return (
    <span
      className={`
        inline-flex items-center
        px-2 py-0.5
        font-ui text-xs font-medium tracking-wide uppercase
        rounded
        ${badgeStyles[type]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}

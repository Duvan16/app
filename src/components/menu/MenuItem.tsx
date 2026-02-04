import { Badge } from "@/components/ui";
import { MenuItem as MenuItemType } from "@/types/menu";

interface MenuItemProps {
  item: MenuItemType;
}

export function MenuItem({ item }: MenuItemProps) {
  return (
    <div className="group py-4 border-b border-forest-700/50 last:border-0">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-display text-lg text-cream-50 group-hover:text-copper-400 transition-colors">
              {item.name}
            </h3>
            {item.badges?.map((badge) => (
              <Badge key={badge} type={badge}>
                {badge}
              </Badge>
            ))}
          </div>
          <p className="font-body text-sm text-cream-400 leading-relaxed">
            {item.description}
          </p>
        </div>
        <span className="font-ui text-base font-medium text-cream-50 whitespace-nowrap">
          ${item.price.toFixed(2)}
        </span>
      </div>
    </div>
  );
}

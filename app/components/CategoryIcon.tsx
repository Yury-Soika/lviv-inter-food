import { Beef, Candy, GlassWater, ShoppingBasket } from "lucide-react";
import type { Category } from "../i18n/types";

const ICONS = {
  basket: ShoppingBasket,
  meat: Beef,
  drink: GlassWater,
  sweet: Candy,
} as const;

type Props = {
  name: Category["icon"];
  size?: number;
};

export const CategoryIcon = ({ name, size = 19 }: Props) => {
  const Icon = ICONS[name];
  return <Icon size={size} aria-hidden />;
};

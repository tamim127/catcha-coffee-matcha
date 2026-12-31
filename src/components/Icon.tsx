import {
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  Coffee,
  ConciergeBell,
  CupSoda,
  Gem,
  Gift,
  Heart,
  HeartHandshake,
  Layers,
  Lightbulb,
  Megaphone,
  MessageCircle,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';

/**
 * The icons a CMS item may name. The owner types one of these names in the "Icon name" field;
 * an unknown name falls back to Sparkles rather than breaking the page.
 */
const ICONS = {
  CalendarCheck,
  CalendarDays,
  ClipboardList,
  Coffee,
  ConciergeBell,
  CupSoda,
  Gem,
  Gift,
  Heart,
  HeartHandshake,
  Layers,
  Lightbulb,
  Megaphone,
  MessageCircle,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Star,
  Users,
} as const;

export const ICON_NAMES = Object.keys(ICONS);

export function Icon({ name, size = 22 }: { name?: string; size?: number }) {
  const Component = (name && ICONS[name as keyof typeof ICONS]) || Sparkles;
  return <Component size={size} aria-hidden="true" />;
}

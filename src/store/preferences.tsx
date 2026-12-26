import { createContext, use, useState, type ReactNode } from 'react';

import { categories, type CategoryId, type Restaurant } from '@/data/restaurants';
import { formatPrice } from '@/utils/format';

export type SortId = 'nearby' | 'recommended' | 'deals' | 'popular' | 'fastest';
export type Filters = { category: CategoryId | null; sort: SortId; maxDeliveryFee: number };
export type CardBrand = 'visa' | 'mastercard';
/** Only the last digits are kept: a full card number never belongs in app state. */
export type PaymentCard = { id: string; brand: CardBrand; last4: string };

export const MAX_DELIVERY_FEE = 10;
export const defaultFilters: Filters = { category: null, sort: 'nearby', maxDeliveryFee: MAX_DELIVERY_FEE };

export const sorts = [
  { id: 'nearby', label: 'Nearest', icon: 'pin' },
  { id: 'recommended', label: 'Recommended', icon: 'bookmark' },
  { id: 'deals', label: 'On Sale', icon: 'percent' },
  { id: 'popular', label: 'Most Popular', icon: 'flame' },
  { id: 'fastest', label: 'Fastest Delivery', icon: 'clock' },
] as const satisfies readonly { id: SortId; label: string; icon: string }[];

type Preferences = {
  favorites: string[];
  filters: Filters;
  cards: PaymentCard[];
  defaultCardId: string | null;
  toggleFavorite: (id: string) => void;
  setFilters: (filters: Filters) => void;
  addCard: (card: Omit<PaymentCard, 'id'>) => void;
  setDefaultCard: (id: string) => void;
};

const PreferencesContext = createContext<Preferences | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(['burger-king', 'combo-spicy']);
  const [filters, setFilters] = useState(defaultFilters);
  const [cards, setCards] = useState<PaymentCard[]>([]);
  const [defaultCardId, setDefaultCard] = useState<string | null>(null);

  return (
    <PreferencesContext
      value={{
        favorites,
        filters,
        cards,
        defaultCardId,
        setFilters,
        setDefaultCard,
        toggleFavorite: (id) =>
          setFavorites((current) =>
            current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
          ),
        addCard: (card) => {
          const id = String(Date.now());
          setCards((current) => [...current, { ...card, id }]);
          setDefaultCard((current) => current ?? id);
        },
      }}>
      {children}
    </PreferencesContext>
  );
}

export function usePreferences() {
  const preferences = use(PreferencesContext);
  if (!preferences) throw new Error('usePreferences must be used inside PreferencesProvider');
  return preferences;
}

const compare: Partial<Record<SortId, (a: Restaurant, b: Restaurant) => number>> = {
  nearby: (a, b) => a.distanceKm - b.distanceKm,
  popular: (a, b) => b.rating - a.rating,
  fastest: (a, b) => a.minutes - b.minutes,
};

/**
 * "Recommended" keeps the order of the list; "On Sale" only keeps restaurants with a discount.
 * Closed restaurants always come last.
 */
export function applyFilters(list: Restaurant[], { category, sort, maxDeliveryFee }: Filters) {
  const result = list.filter(
    (item) =>
      (!category || item.category === category) &&
      item.deliveryFee <= maxDeliveryFee &&
      (sort !== 'deals' || item.discount)
  );
  return result.sort((a, b) => Number(b.open) - Number(a.open) || (compare[sort]?.(a, b) ?? 0));
}

/** One label per filter that differs from the default. */
export function describeFilters({ category, sort, maxDeliveryFee }: Filters) {
  const labels: string[] = [];
  if (category) labels.push(categories.find((item) => item.id === category)?.name ?? category);
  if (sort !== defaultFilters.sort) labels.push(sorts.find((item) => item.id === sort)?.label ?? sort);
  if (maxDeliveryFee === 0) labels.push('Free shipping');
  else if (maxDeliveryFee < MAX_DELIVERY_FEE) labels.push(`Delivery up to ${formatPrice(maxDeliveryFee)}`);
  return labels;
}

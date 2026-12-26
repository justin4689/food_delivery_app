import { createContext, use, useState, type ReactNode } from 'react';

import type { CategoryId, Restaurant } from '@/data/restaurants';

export type SortId = 'recommended' | 'fastest' | 'popular';
export type Filters = { category: CategoryId | null; sort: SortId; maxDeliveryFee: number };
export type CardBrand = 'visa' | 'mastercard';
/** Only the last digits are kept: a full card number never belongs in app state. */
export type PaymentCard = { id: string; brand: CardBrand; last4: string };

export const MAX_DELIVERY_FEE = 10;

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
  const [filters, setFilters] = useState<Filters>({
    category: null,
    sort: 'recommended',
    maxDeliveryFee: MAX_DELIVERY_FEE,
  });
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

export function applyFilters(list: Restaurant[], { category, sort, maxDeliveryFee }: Filters) {
  const result = list.filter(
    (item) => (!category || item.category === category) && item.deliveryFee <= maxDeliveryFee
  );
  if (sort === 'fastest') result.sort((a, b) => a.minutes - b.minutes);
  if (sort === 'popular') result.sort((a, b) => b.rating - a.rating);
  return result;
}

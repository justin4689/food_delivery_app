import { createContext, use, useState, type ReactNode } from 'react';

import { dishPrice, getDish, type Size } from '@/data/menu';
import { getRestaurant } from '@/data/restaurants';

export type CartLine = { dishId: string; size: Size; quantity: number };

export type Order = {
  id: string;
  restaurantId: string;
  status: 'ongoing' | 'completed';
  kind: 'Food' | 'Drink';
  date: string;
  summary: string;
  itemCount: number;
  total: number;
  payment: string;
  lines: CartLine[];
  rated: boolean;
};

const VOUCHER_VALUE = 15;

type Orders = {
  restaurantId: string | null;
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  deliveryFee: number;
  voucher: boolean;
  discount: number;
  total: number;
  orders: Order[];
  addToCart: (restaurantId: string, line: CartLine) => void;
  changeQuantity: (line: CartLine, delta: number) => void;
  setVoucher: (enabled: boolean) => void;
  clearCart: () => void;
  placeOrder: (payment: string) => void;
  reorder: (order: Order) => void;
  markRated: (orderId: string) => void;
};

const OrdersContext = createContext<Orders | null>(null);

const initialOrders: Order[] = [
  {
    id: 'demo-1',
    restaurantId: 'starbucks',
    status: 'completed',
    kind: 'Drink',
    date: 'Tuesday, 03 March 2026',
    summary: 'Caffè Latte',
    itemCount: 2,
    total: 8,
    payment: 'Cash',
    lines: [{ dishId: 'caffe-latte', size: 'M', quantity: 2 }],
    rated: false,
  },
  {
    id: 'demo-2',
    restaurantId: 'burger-king',
    status: 'completed',
    kind: 'Food',
    date: 'Tuesday, 03 March 2026',
    summary: 'Combo Spicy Tender',
    itemCount: 2,
    total: 20.3,
    payment: 'Paypal',
    lines: [{ dishId: 'combo-spicy', size: 'M', quantity: 2 }],
    rated: false,
  },
  {
    id: 'demo-3',
    restaurantId: 'napoli',
    status: 'completed',
    kind: 'Food',
    date: 'Friday, 27 February 2026',
    summary: 'Margherita',
    itemCount: 2,
    total: 24.3,
    payment: 'Cash',
    lines: [
      { dishId: 'margherita', size: 'M', quantity: 1 },
      { dishId: 'pepperoni', size: 'M', quantity: 1 },
    ],
    rated: true,
  },
  {
    id: 'demo-4',
    restaurantId: 'wings-house',
    status: 'completed',
    kind: 'Food',
    date: 'Sunday, 22 February 2026',
    summary: 'Smoky BBQ Wings',
    itemCount: 1,
    total: 9.5,
    payment: 'Cash',
    lines: [{ dishId: 'bbq-wings', size: 'M', quantity: 1 }],
    rated: false,
  },
];

const isSameLine = (a: CartLine, b: CartLine) => a.dishId === b.dishId && a.size === b.size;

export const linePrice = (line: CartLine) => {
  const dish = getDish(line.dishId);
  return dish ? dishPrice(dish, line.size) * line.quantity : 0;
};

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [restaurantId, setRestaurantId] = useState<string | null>(null);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [voucher, setVoucher] = useState(false);
  const [orders, setOrders] = useState(initialOrders);

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + linePrice(line), 0);
  const deliveryFee = (restaurantId && getRestaurant(restaurantId)?.deliveryFee) || 0;
  const discount = voucher ? Math.min(VOUCHER_VALUE, subtotal) : 0;
  const total = subtotal + deliveryFee - discount;

  const clearCart = () => {
    setLines([]);
    setRestaurantId(null);
    setVoucher(false);
  };

  return (
    <OrdersContext
      value={{
        restaurantId,
        lines,
        itemCount,
        subtotal,
        deliveryFee,
        voucher,
        discount,
        total,
        orders,
        setVoucher,
        clearCart,
        addToCart: (nextRestaurantId, line) => {
          // An order belongs to one restaurant: switching starts a new cart.
          const current = nextRestaurantId === restaurantId ? lines : [];
          setRestaurantId(nextRestaurantId);
          setLines(
            current.some((item) => isSameLine(item, line))
              ? current.map((item) =>
                  isSameLine(item, line) ? { ...item, quantity: item.quantity + line.quantity } : item
                )
              : [...current, line]
          );
        },
        changeQuantity: (line, delta) =>
          setLines((current) =>
            current
              .map((item) => (isSameLine(item, line) ? { ...item, quantity: item.quantity + delta } : item))
              .filter((item) => item.quantity > 0)
          ),
        placeOrder: (payment) => {
          if (!restaurantId || lines.length === 0) return;
          const order: Order = {
            id: String(Date.now()),
            restaurantId,
            status: 'ongoing',
            kind: getRestaurant(restaurantId)?.category === 'coffee' ? 'Drink' : 'Food',
            date: new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              day: '2-digit',
              month: 'long',
              year: 'numeric',
            }),
            summary: getDish(lines[0].dishId)?.name ?? '',
            itemCount,
            total,
            payment,
            lines,
            rated: false,
          };
          // Only one delivery is tracked at a time: the previous one is considered delivered.
          setOrders((current) => [order, ...current.map((item) => ({ ...item, status: 'completed' as const }))]);
        },
        reorder: (order) => {
          setRestaurantId(order.restaurantId);
          setLines(order.lines);
          setVoucher(false);
        },
        markRated: (orderId) =>
          setOrders((current) => current.map((item) => (item.id === orderId ? { ...item, rated: true } : item))),
      }}>
      {children}
    </OrdersContext>
  );
}

export function useOrders() {
  const orders = use(OrdersContext);
  if (!orders) throw new Error('useOrders must be used inside OrdersProvider');
  return orders;
}

/**
 * OrdersContext
 * ─────────────────────────────────────────────────────────────────────────────
 * Order history for the signed-in member, persisted to localStorage per user.
 * - Seeded with `sampleOrders` the first time a member signs in.
 * - New purchases are added via `addOrder`.
 * - Orders can be cancelled within 48 hours of being placed (`canCancel`).
 * Guests see the read-only sample history.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { createContext, useContext, useState, useCallback } from 'react';
import type { ReactNode } from 'react';
import type { Order } from '../types';
import { sampleOrders } from '../data/books';
import { useAuth } from './AuthContext';

export const CANCEL_WINDOW_MS = 48 * 60 * 60 * 1000;

interface OrdersContextValue {
  orders: Order[];
  addOrder: (order: Order) => void;
  cancelOrder: (orderId: string) => void;
  /** True when the order is still open and inside the 48-hour cancellation window. */
  canCancel: (order: Order) => boolean;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

const storageKey = (userId: string) => `bw_orders_${userId}`;

function loadForUser(userId: string): Order[] {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    return raw ? (JSON.parse(raw) as Order[]) : sampleOrders;
  } catch {
    return sampleOrders;
  }
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, user } = useAuth();
  // In-memory cache per user; falls back to localStorage, then to the seeded history.
  const [byUser, setByUser] = useState<Record<string, Order[]>>({});
  const userId = isAuthenticated && user ? user.id : null;
  const orders = userId ? byUser[userId] ?? loadForUser(userId) : sampleOrders;

  const update = useCallback(
    (fn: (prev: Order[]) => Order[]) => {
      if (!userId) return;
      setByUser((all) => {
        const next = fn(all[userId] ?? loadForUser(userId));
        localStorage.setItem(storageKey(userId), JSON.stringify(next));
        return { ...all, [userId]: next };
      });
    },
    [userId]
  );

  const addOrder = useCallback((order: Order) => update((prev) => [order, ...prev]), [update]);

  const cancelOrder = useCallback(
    (orderId: string) =>
      update((prev) => prev.map((o) => (o.id === orderId ? { ...o, status: 'Cancelled' } : o))),
    [update]
  );

  const canCancel = useCallback(
    (order: Order) =>
      (order.status === 'Processing' || order.status === 'Shipped') &&
      order.placedAt !== undefined &&
      Date.now() - order.placedAt < CANCEL_WINDOW_MS,
    []
  );

  return (
    <OrdersContext.Provider value={{ orders, addOrder, cancelOrder, canCancel }}>
      {children}
    </OrdersContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error('useOrders must be used inside OrdersProvider');
  return ctx;
}

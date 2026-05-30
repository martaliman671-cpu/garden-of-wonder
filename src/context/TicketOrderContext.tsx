"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";

type VisitorType = "non-resident" | "sg-resident" | null;

export type TicketType = "adult" | "child" | "senior";

export interface TicketOrderItem {
  attractionSlug: string;
  attractionTitle: string;
  date: string;
  timeSlot?: string;
  ticketType: TicketType;
  quantity: number;
  price: number; // price per ticket in SGD
}

interface TicketOrderState {
  visitorType: VisitorType;
  items: TicketOrderItem[];
  currency: "SGD";
}

interface TicketOrderContextValue extends TicketOrderState {
  setVisitorType: (type: Exclude<VisitorType, null>) => void;
  addOrUpdateItem: (item: Omit<TicketOrderItem, "price"> & { price: number }) => void;
  removeItem: (attractionSlug: string, ticketType: TicketType) => void;
  clearOrder: () => void;
  getOrderTotal: () => number;
  hasItems: () => boolean;
}

const TicketOrderContext = createContext<TicketOrderContextValue | undefined>(undefined);

export function TicketOrderProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<TicketOrderState>({
    visitorType: null,
    items: [],
    currency: "SGD",
  });

  const value = useMemo<TicketOrderContextValue>(
    () => ({
      ...state,
      setVisitorType: (type) =>
        setState((prev) => ({
          ...prev,
          visitorType: type,
        })),
      addOrUpdateItem: (item) =>
        setState((prev) => {
          const idx = prev.items.findIndex(
            (i) =>
              i.attractionSlug === item.attractionSlug &&
              i.ticketType === item.ticketType &&
              i.date === item.date &&
              i.timeSlot === item.timeSlot
          );
          const nextItems = [...prev.items];
          if (idx >= 0) {
            nextItems[idx] = { ...nextItems[idx], ...item };
          } else {
            nextItems.push(item);
          }
          return { ...prev, items: nextItems };
        }),
      removeItem: (attractionSlug, ticketType) =>
        setState((prev) => ({
          ...prev,
          items: prev.items.filter(
            (i) => !(i.attractionSlug === attractionSlug && i.ticketType === ticketType)
          ),
        })),
      clearOrder: () =>
        setState({
          visitorType: null,
          items: [],
          currency: "SGD",
        }),
      getOrderTotal: () =>
        state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      hasItems: () => state.items.length > 0,
    }),
    [state]
  );

  return <TicketOrderContext.Provider value={value}>{children}</TicketOrderContext.Provider>;
}

export function useTicketOrder() {
  const ctx = useContext(TicketOrderContext);
  if (!ctx) {
    throw new Error("useTicketOrder must be used within TicketOrderProvider");
  }
  return ctx;
}


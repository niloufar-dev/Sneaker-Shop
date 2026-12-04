import { create } from "zustand";
import { persist } from "zustand/middleware";

export const getKey = (item) =>
  `${item.slug}-${item.colorId}-${item.size}`;

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      isOpen: false,

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      addItem: (item) =>
        set((state) => {
          const key = getKey(item);
          const exists = state.items.some((i) => getKey(i) === key);

          if (exists) {
            return {
              items: state.items.map((i) =>
                getKey(i) === key
                  ? { ...i, quantity: i.quantity + 1 }
                  : i
              ),
            };
          }

          return {
            items: [...state.items, { ...item, quantity: 1 }],
          };
        }),

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((i) => getKey(i) !== key),
        })),

      clearCart: () => set({ items: [] }),

      increase: (key) =>
        set((state) => ({
          items: state.items.map((i) =>
            getKey(i) === key
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        })),

      decrease: (key) =>
        set((state) => ({
          items: state.items.map((i) =>
            getKey(i) === key && i.quantity > 1
              ? { ...i, quantity: i.quantity - 1 }
              : i
          ),
        })),
    }),
    {
      name: "cart-storage",

      partialize: (state) => ({
        items: state.items,
      }),
    }
  )
);
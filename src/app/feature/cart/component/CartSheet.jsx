"use client";

import Image from "next/image";
import { Minus, Plus, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { getKey, useCartStore } from "@/app/feature/cart/useCartStore";

export default function CartSheet() {
  const items = useCartStore((s) => s.items);
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const increase = useCartStore((s) => s.increase);
  const decrease = useCartStore((s) => s.decrease);
  const removeItem = useCartStore((s) => s.removeItem);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        showCloseButton={false}
        
        className="!inset-0 !h-dvh !w-full !max-w-none gap-0 rounded-none border-0 bg-[#f7f7f5] p-0 sm:!inset-y-2 sm:!right-2 sm:!left-auto sm:!h-auto sm:!w-[525px] sm:rounded-3xl"
      >
        
        <div className="flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <SheetTitle className="text-2xl font-extrabold uppercase tracking-tight">
              Your bag
            </SheetTitle>
            <span className="flex size-8 items-center justify-center rounded-full bg-white text-sm">
              {count}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={closeCart}
            className="flex size-12 items-center justify-center rounded-full bg-white"
          >
            <X className="size-5" />
          </button>
        </div>

        
        <div className="min-h-0 flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <p className="py-10 text-center text-sm text-neutral-500">Your bag is empty.</p>
          ) : (
            <ul className="rounded-2xl bg-white px-4">
              {items.map((item) => {
                const key = getKey(item);
                return (
                  <li key={key} className="flex gap-4 border-b py-4 last:border-b-0">
                    <div className="relative size-[110px] shrink-0 overflow-hidden rounded-xl bg-[#ecede9]">
                      <Image src={item.image} alt={item.name} fill sizes="110px" className="object-contain p-1" />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex justify-between gap-2 text-sm">
                        <div>
                          <p>{item.name}</p>
                          <p className="mt-1 text-xs text-neutral-600">
                            <span className="text-neutral-500">Colour:</span> {item.colorName}
                          </p>
                          <p className="text-xs text-neutral-600">
                            <span className="text-neutral-500">Size:</span> {item.size}
                          </p>
                        </div>
                        <p>${(item.price * item.quantity).toFixed(2)}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center rounded-full border">
                          <button type="button" aria-label="Decrease" onClick={() => decrease(key)} className="flex size-8 items-center justify-center">
                            <Minus className="size-3" />
                          </button>
                          <span className="w-5 text-center text-xs">{item.quantity}</span>
                          <button type="button" aria-label="Increase" onClick={() => increase(key)} className="flex size-8 items-center justify-center">
                            <Plus className="size-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label="Remove"
                          onClick={() => removeItem(key)}
                          className="flex size-8 items-center justify-center rounded-full bg-neutral-100"
                        >
                          <X className="size-3.5" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        
        <div className="m-2 rounded-2xl bg-white p-4">
          <div className="flex items-center justify-between text-lg">
            <span>Subtotal</span>
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </div>
          <p className="mt-2 text-sm text-neutral-600">Shipping and taxes are added at checkout.</p>
          <button
            type="button"
            disabled={items.length === 0}
            className="mt-4 h-14 w-full rounded-full bg-[#f0492a] text-lg font-medium text-white disabled:opacity-50"
          >
            Check out
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
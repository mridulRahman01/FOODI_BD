"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatTaka } from "@/lib/data";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    deliveryFee,
    total,
  } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 z-50 bg-black/40 transition-opacity ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-neutral-900">
            <ShoppingBag size={20} className="text-primary-600" />
            Your Cart
          </h2>
          <button
            onClick={closeCart}
            className="rounded-full p-2 hover:bg-neutral-100"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-50">
              <ShoppingBag size={36} className="text-primary-400" />
            </div>
            <p className="font-semibold text-neutral-900">Your cart is empty</p>
            <p className="text-sm text-neutral-500">
              Add delicious food from your favourite restaurants.
            </p>
            <Link
              href="/restaurants"
              onClick={closeCart}
              className="mt-2 rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white hover:bg-primary-700"
            >
              Browse Restaurants
            </Link>
          </div>
        ) : (
          <>
            <p className="px-5 pt-3 text-xs font-medium text-neutral-500">
              From{" "}
              <span className="font-bold text-neutral-800">
                {items[0].restaurantName}
              </span>
            </p>
            <div className="flex-1 overflow-y-auto px-5 py-3">
              <ul className="space-y-4">
                {items.map((item) => (
                  <li
                    key={item.menuItem.id}
                    className="flex gap-3 rounded-2xl border border-neutral-100 p-3"
                  >
                    {item.menuItem.image && (
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={item.menuItem.image}
                          alt={item.menuItem.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col">
                      <p className="text-sm font-semibold text-neutral-900 line-clamp-1">
                        {item.menuItem.name}
                      </p>
                      <p className="text-sm font-bold text-primary-600">
                        {formatTaka(item.menuItem.price)}
                      </p>
                      <div className="mt-1 flex items-center gap-3">
                        <div className="flex items-center gap-2 rounded-full border border-neutral-200 px-1 py-0.5">
                          <button
                            onClick={() =>
                              updateQuantity(item.menuItem.id, item.quantity - 1)
                            }
                            className="rounded-full p-1 hover:bg-neutral-100"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-5 text-center text-sm font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.menuItem.id, item.quantity + 1)
                            }
                            className="rounded-full p-1 hover:bg-neutral-100"
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.menuItem.id)}
                          className="text-neutral-400 hover:text-primary-600"
                          aria-label="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-neutral-100 px-5 py-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>{formatTaka(subtotal)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery fee</span>
                  <span>{formatTaka(deliveryFee)}</span>
                </div>
                <div className="flex justify-between pt-1 text-base font-extrabold text-neutral-900">
                  <span>Total</span>
                  <span>{formatTaka(total)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="mt-4 block w-full rounded-full bg-primary-600 py-3.5 text-center text-sm font-bold text-white transition hover:bg-primary-700"
              >
                Go to Checkout
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Loader2,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { ordersApi, ApiError } from "@/lib/api";
import { formatTaka } from "@/lib/data";
import { Order } from "@/lib/types";

const paymentMethods = [
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
  { id: "bkash", label: "bKash", icon: Smartphone },
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
];

export default function CheckoutPage() {

  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const { user } = useAuth();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState("cod");
  const [placing, setPlacing] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [orderError, setOrderError] = useState("");

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setOrderError("");
    setPlacing(true);

    let order: Order = {
      id: `FD-${Date.now().toString(36).toUpperCase()}`,
      items,
      subtotal,
      deliveryFee,
      total,
      address,
      phone,
      paymentMethod: payment,
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    let persistedToApi = false;

    if (user) {
      // Logged in: the Express API is the source of truth. It recomputes
      // every price server-side — we only send item ids and quantities.
      try {
        const { order: apiOrder } = await ordersApi.create({
          items: items.map((i) => ({
            itemId: i.menuItem.id,
            quantity: i.quantity,
          })),
          address,
          phone,
          note,
          paymentMethod: payment,
        });
        order = {
          ...order,
          id: apiOrder.id,
          subtotal: apiOrder.subtotal,
          deliveryFee: apiOrder.deliveryFee,
          total: apiOrder.total,
          createdAt: apiOrder.createdAt,
        };
        persistedToApi = true;
      } catch (err) {
        // Validation problems (bad phone, below minimum order…) should be
        // shown to the user, not swallowed into a fake local order.
        if (err instanceof ApiError && err.status < 500) {
          setOrderError(err.message);
          setPlacing(false);
          return;
        }
        // API down or server error — fall through to the local demo order.
      }
    }

    if (!persistedToApi) {
      // Guest (or API unavailable): keep the demo-mode local order.
      try {
        const existing: Order[] = JSON.parse(
          localStorage.getItem("foodi-orders") || "[]"
        );
        localStorage.setItem(
          "foodi-orders",
          JSON.stringify([order, ...existing])
        );
      } catch {
        // storage unavailable — order still placed
      }
    }

    clearCart();
    setPlacing(false);
    setPlacedOrderId(order.id);
  };

  if (placedOrderId) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg ring-1 ring-neutral-100">
          <CheckCircle2 size={56} className="mx-auto text-green-500" />
          <h1 className="mt-4 text-2xl font-extrabold text-neutral-900">
            Order placed!
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Order <strong>{placedOrderId}</strong> is being prepared. A rider
            will pick it up shortly.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/orders"
              className="rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white hover:bg-primary-700"
            >
              Track Order
            </Link>
            <Link
              href="/restaurants"
              className="rounded-full border border-neutral-200 px-6 py-3 text-sm font-bold text-neutral-700 hover:bg-neutral-50"
            >
              Order more
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-50">
          <ShoppingBag size={36} className="text-primary-400" />
        </div>
        <h1 className="text-xl font-extrabold text-neutral-900">
          Your cart is empty
        </h1>
        <p className="text-sm text-neutral-500">
          Add some food to your cart before checking out.
        </p>
        <Link
          href="/restaurants"
          className="rounded-full bg-primary-600 px-8 py-3 text-sm font-bold text-white hover:bg-primary-700"
        >
          Browse Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
        Checkout
      </h1>
      <form
        onSubmit={placeOrder}
        className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-5"
      >
        {/* Left: delivery details */}
        <div className="space-y-6 lg:col-span-3">
          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <h2 className="text-lg font-bold text-neutral-900">
              Delivery details
            </h2>
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
                  Delivery address
                </label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, road, area, city"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-primary-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
                  Phone number
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-primary-400"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-neutral-700">
                  Note for rider (optional)
                </label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="e.g. Call when you arrive at the gate"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm outline-none focus:border-primary-400"
                />
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <h2 className="text-lg font-bold text-neutral-900">
              Payment method
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {paymentMethods.map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPayment(pm.id)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border-2 p-4 text-sm font-semibold transition ${
                    payment === pm.id
                      ? "border-primary-600 bg-primary-50 text-primary-700"
                      : "border-neutral-200 text-neutral-600 hover:border-neutral-300"
                  }`}
                >
                  <pm.icon size={24} />
                  {pm.label}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Right: summary */}
        <div className="lg:col-span-2">
          <section className="sticky top-24 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <h2 className="text-lg font-bold text-neutral-900">
              Order summary
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              From <strong>{items[0].restaurantName}</strong>
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {items.map((i) => (
                <li key={i.menuItem.id} className="flex justify-between gap-2">
                  <span className="text-neutral-700">
                    {i.quantity}× {i.menuItem.name}
                  </span>
                  <span className="shrink-0 font-semibold">
                    {formatTaka(i.menuItem.price * i.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1.5 border-t border-neutral-100 pt-4 text-sm">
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
            {orderError && (
              <p className="mt-4 rounded-xl bg-primary-50 p-3 text-xs font-medium text-primary-700">
                {orderError}
              </p>
            )}
            <button
              type="submit"
              disabled={placing}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-primary-600 py-3.5 text-sm font-bold text-white transition hover:bg-primary-700 disabled:opacity-60"
            >
              {placing && <Loader2 size={16} className="animate-spin" />}
              Place Order • {formatTaka(total)}
            </button>
            {!user && (
              <p className="mt-3 text-center text-xs text-neutral-400">
                You&apos;re ordering as a guest.{" "}
                <Link href="/login" className="text-primary-600 underline">
                  Log in
                </Link>{" "}
                to save orders to your account.
              </p>
            )}
          </section>
        </div>
      </form>
    </div>
  );
}

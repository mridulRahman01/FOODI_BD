"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CloudOff, ReceiptText } from "lucide-react";
import { formatTaka } from "@/lib/data";
import { useAuth } from "@/context/AuthContext";
import { ordersApi, type ApiOrder } from "@/lib/api";
import { Order } from "@/lib/types";

interface DisplayOrder {
  id: string;
  restaurantName: string;
  items: { name: string; unitPrice: number; quantity: number }[];
  total: number;
  status: string;
  createdAt: string;
  source: "account" | "local";
}

const statusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  on_the_way: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  on_the_way: "On the way",
  delivered: "Delivered",
};

function fromApi(o: ApiOrder): DisplayOrder {
  return {
    id: o.id,
    restaurantName: o.restaurantName,
    items: o.items,
    total: o.total,
    status: o.status,
    createdAt: o.createdAt,
    source: "account",
  };
}

function fromLocal(o: Order): DisplayOrder {
  return {
    id: o.id,
    restaurantName: o.items[0]?.restaurantName ?? "Unknown restaurant",
    items: o.items.map((i) => ({
      name: i.menuItem.name,
      unitPrice: i.menuItem.price,
      quantity: i.quantity,
    })),
    total: o.total,
    status: o.status,
    createdAt: o.createdAt,
    source: "local",
  };
}

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<DisplayOrder[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    let cancelled = false;

    (async () => {
      const merged: DisplayOrder[] = [];

      if (user) {
        try {
          const { orders: apiOrders } = await ordersApi.list();
          merged.push(...apiOrders.map(fromApi));
        } catch {
          // API unreachable — fall back to whatever we have locally
        }
      }

      try {
        const local: Order[] = JSON.parse(
          localStorage.getItem("foodi-orders") || "[]"
        );
        const seen = new Set(merged.map((o) => o.id));
        merged.push(...local.map(fromLocal).filter((o) => !seen.has(o.id)));
      } catch {
        // corrupted storage
      }

      merged.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

      if (!cancelled) {
        setOrders(merged);
        setLoaded(true);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [user, authLoading]);

  if (!loaded) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-sm text-neutral-400">
        Loading orders…
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-50">
          <ReceiptText size={36} className="text-primary-400" />
        </div>
        <h1 className="text-xl font-extrabold text-neutral-900">
          No orders yet
        </h1>
        <p className="text-sm text-neutral-500">
          When you place an order, it will show up here.
        </p>
        <Link
          href="/restaurants"
          className="rounded-full bg-primary-600 px-8 py-3 text-sm font-bold text-white hover:bg-primary-700"
        >
          Order Food
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
        My Orders
      </h1>
      <ul className="mt-6 space-y-4">
        {orders.map((order) => (
          <li
            key={order.id}
            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-neutral-100"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-bold text-neutral-900">
                  {order.restaurantName}
                </p>
                <p className="flex items-center gap-1.5 text-xs text-neutral-400">
                  #{order.id} •{" "}
                  {new Date(order.createdAt).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                  {order.source === "local" && (
                    <span
                      title="Guest order — stored only in this browser"
                      className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-0.5 font-medium text-neutral-500"
                    >
                      <CloudOff size={11} /> guest
                    </span>
                  )}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  statusStyles[order.status] ?? "bg-neutral-100 text-neutral-600"
                }`}
              >
                {statusLabels[order.status] ?? order.status}
              </span>
            </div>
            <ul className="mt-4 space-y-1 border-t border-neutral-100 pt-3 text-sm text-neutral-600">
              {order.items.map((i, idx) => (
                <li key={idx} className="flex justify-between">
                  <span>
                    {i.quantity}× {i.name}
                  </span>
                  <span>{formatTaka(i.unitPrice * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex justify-between border-t border-neutral-100 pt-3 text-sm font-extrabold text-neutral-900">
              <span>Total</span>
              <span>{formatTaka(order.total)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

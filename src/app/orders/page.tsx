"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ReceiptText } from "lucide-react";
import { formatTaka } from "@/lib/data";
import { Order } from "@/lib/types";

const statusStyles: Record<Order["status"], string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  on_the_way: "bg-purple-50 text-purple-700",
  delivered: "bg-green-50 text-green-700",
};

const statusLabels: Record<Order["status"], string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  on_the_way: "On the way",
  delivered: "Delivered",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOrders(JSON.parse(localStorage.getItem("foodi-orders") || "[]"));
    } catch {
      // corrupted storage
    }
    setLoaded(true);
  }, []);

  if (!loaded) return null;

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
                  {order.items[0]?.restaurantName}
                </p>
                <p className="text-xs text-neutral-400">
                  {order.id} •{" "}
                  {new Date(order.createdAt).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${statusStyles[order.status]}`}
              >
                {statusLabels[order.status]}
              </span>
            </div>
            <ul className="mt-4 space-y-1 border-t border-neutral-100 pt-3 text-sm text-neutral-600">
              {order.items.map((i) => (
                <li key={i.menuItem.id} className="flex justify-between">
                  <span>
                    {i.quantity}× {i.menuItem.name}
                  </span>
                  <span>{formatTaka(i.menuItem.price * i.quantity)}</span>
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

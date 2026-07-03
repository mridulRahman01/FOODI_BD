"use client";

import { useMemo } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Bike, Search, ShoppingBag, Utensils } from "lucide-react";
import RestaurantCard from "@/components/RestaurantCard";
import { cities, cuisines, restaurants } from "@/lib/data";
import { ServiceType } from "@/lib/types";

const serviceTabs: { id: ServiceType; label: string; icon: typeof Bike }[] = [
  { id: "delivery", label: "Food Delivery", icon: Bike },
  { id: "pickup", label: "Pick-up", icon: ShoppingBag },
  { id: "dinein", label: "Dine-in", icon: Utensils },
];

export default function RestaurantsClient() {
  const router = useRouter();
  const params = useSearchParams();

  const type = (params.get("type") as ServiceType) || "delivery";
  const cuisine = params.get("cuisine") || "";
  const city = params.get("city") || "";
  const search = (params.get("search") || "").toLowerCase();

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`/restaurants?${next.toString()}`);
  };

  const filtered = useMemo(() => {
    return restaurants.filter((r) => {
      if (!r.services.includes(type)) return false;
      if (cuisine && !r.cuisines.includes(cuisine)) return false;
      if (city && r.city !== city) return false;
      if (search) {
        const haystack = [
          r.name,
          r.address,
          ...r.cuisines,
          ...r.menu.map((m) => m.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(search)) return false;
      }
      return true;
    });
  }, [type, cuisine, city, search]);

  const cityName = cities.find((c) => c.id === city)?.name;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Service type tabs */}
      <div className="flex flex-wrap gap-3">
        {serviceTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setParam("type", tab.id)}
            className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${
              type === tab.id
                ? "bg-primary-600 text-white shadow-lg shadow-primary-600/25"
                : "bg-white text-neutral-700 ring-1 ring-neutral-200 hover:ring-primary-300"
            }`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Cuisine chips */}
      <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto pb-2">
        <button
          onClick={() => setParam("cuisine", "")}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
            !cuisine
              ? "bg-neutral-900 text-white"
              : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
          }`}
        >
          All
        </button>
        {cuisines.map((c) => (
          <button
            key={c.id}
            onClick={() => setParam("cuisine", c.id === cuisine ? "" : c.id)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
              cuisine === c.id
                ? "bg-neutral-900 text-white"
                : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
            }`}
          >
            <span className="relative h-5 w-5 overflow-hidden rounded-full">
              <Image src={c.image} alt={c.name} fill sizes="20px" className="object-cover" />
            </span>
            {c.name}
          </button>
        ))}
      </div>

      {/* Heading */}
      <div className="mt-8 flex items-center justify-between">
        <h1 className="text-xl font-extrabold text-neutral-900 sm:text-2xl">
          {filtered.length} restaurant{filtered.length !== 1 && "s"}
          {cityName ? ` in ${cityName}` : ""}
          {search ? ` for “${params.get("search")}”` : ""}
        </h1>
        {(cuisine || city || search) && (
          <button
            onClick={() => router.push(`/restaurants?type=${type}`)}
            className="text-sm font-semibold text-primary-600 hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-50">
            <Search size={32} className="text-primary-400" />
          </div>
          <p className="font-bold text-neutral-900">No restaurants found</p>
          <p className="max-w-sm text-sm text-neutral-500">
            Try a different search, cuisine or service type.
          </p>
        </div>
      )}
    </div>
  );
}

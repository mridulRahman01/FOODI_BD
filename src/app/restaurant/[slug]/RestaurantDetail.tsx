"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Bike, Clock, MapPin, Plus, Search, Star } from "lucide-react";
import { Restaurant } from "@/lib/types";
import { cuisines, formatTaka } from "@/lib/data";
import { useCart } from "@/context/CartContext";

export default function RestaurantDetail({
  restaurant,
}: {
  restaurant: Restaurant;
}) {
  const { addItem } = useCart();
  const [menuSearch, setMenuSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("");

  const cuisineNames = restaurant.cuisines
    .map((id) => cuisines.find((c) => c.id === id)?.name)
    .filter(Boolean)
    .join(" • ");

  const categories = useMemo(
    () => [...new Set(restaurant.menu.map((m) => m.category))],
    [restaurant.menu]
  );

  const grouped = useMemo(() => {
    const q = menuSearch.toLowerCase();
    return categories
      .map((cat) => ({
        category: cat,
        items: restaurant.menu.filter(
          (m) =>
            m.category === cat &&
            (q === "" ||
              m.name.toLowerCase().includes(q) ||
              m.description.toLowerCase().includes(q))
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [categories, restaurant.menu, menuSearch]);

  const scrollTo = (cat: string) => {
    setActiveCategory(cat);
    document
      .getElementById(`cat-${cat}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      {/* Cover */}
      <div className="relative h-56 w-full sm:h-72">
        <Image
          src={restaurant.coverImage}
          alt={restaurant.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6">
            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
              {restaurant.name}
            </h1>
            <p className="mt-1 text-sm text-white/80">{cuisineNames}</p>
          </div>
        </div>
      </div>

      {/* Info bar */}
      <div className="border-b border-neutral-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 text-sm text-neutral-700 sm:px-6">
          <span className="flex items-center gap-1.5 rounded-lg bg-green-50 px-2.5 py-1 font-bold text-green-700">
            <Star size={14} fill="currentColor" />
            {restaurant.rating}
            <span className="font-normal text-green-600">
              ({restaurant.totalReviews.toLocaleString()}+)
            </span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={15} className="text-primary-600" />
            {restaurant.deliveryTime}
          </span>
          <span className="flex items-center gap-1.5">
            <Bike size={15} className="text-primary-600" />
            Delivery {formatTaka(restaurant.deliveryFee)} • Min{" "}
            {formatTaka(restaurant.minOrder)}
          </span>
          <span className="flex items-center gap-1.5 text-neutral-500">
            <MapPin size={15} className="text-primary-600" />
            {restaurant.address}
          </span>
          {restaurant.promo && (
            <span className="rounded-full bg-primary-600 px-3 py-1 text-xs font-bold text-white">
              {restaurant.promo}
            </span>
          )}
        </div>
      </div>

      {/* Category nav + search */}
      <div className="sticky top-16 z-30 border-b border-neutral-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <div className="no-scrollbar flex flex-1 gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => scrollTo(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === cat
                    ? "bg-primary-600 text-white"
                    : "text-neutral-600 hover:bg-neutral-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative hidden sm:block">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              value={menuSearch}
              onChange={(e) => setMenuSearch(e.target.value)}
              placeholder="Search in menu"
              className="w-48 rounded-full border border-neutral-200 bg-neutral-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-primary-400"
            />
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {grouped.length === 0 && (
          <p className="py-12 text-center text-neutral-500">
            No dishes match your search.
          </p>
        )}
        {grouped.map((group) => (
          <section
            key={group.category}
            id={`cat-${group.category}`}
            className="scroll-mt-36 py-4"
          >
            <h2 className="mb-4 text-xl font-extrabold text-neutral-900">
              {group.category}
            </h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-neutral-100 bg-white p-4 transition hover:shadow-md"
                >
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-bold text-neutral-900">
                      {item.name}
                      {item.popular && (
                        <span className="ml-2 rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-bold uppercase text-primary-600">
                          Popular
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-500 line-clamp-2">
                      {item.description}
                    </p>
                    <p className="mt-auto pt-2 font-extrabold text-primary-600">
                      {formatTaka(item.price)}
                    </p>
                  </div>
                  <div className="relative shrink-0">
                    {item.image ? (
                      <div className="relative h-24 w-24 overflow-hidden rounded-xl sm:h-28 sm:w-28">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="112px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-24 w-24 rounded-xl bg-neutral-50 sm:h-28 sm:w-28" />
                    )}
                    <button
                      onClick={() => addItem(item, restaurant)}
                      className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg transition hover:scale-110 hover:bg-primary-700"
                      aria-label={`Add ${item.name} to cart`}
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

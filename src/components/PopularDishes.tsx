"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus, Star } from "lucide-react";
import Slider from "./Slider";
import { restaurants, formatTaka } from "@/lib/data";
import { useCart } from "@/context/CartContext";

// One signature dish per restaurant so the row stays varied.
const picks: { restaurantId: string; itemId: string }[] = [
  { restaurantId: "r1", itemId: "r1-1" }, // Kacchi Biryani
  { restaurantId: "r2", itemId: "r2-7" }, // BBQ Chicken Pizza
  { restaurantId: "r3", itemId: "r3-4" }, // Beef Cheese Burger
  { restaurantId: "r4", itemId: "r4-9" }, // Chow Mein
  { restaurantId: "r5", itemId: "r5-10" }, // Seekh Kebab
  { restaurantId: "r6", itemId: "r6-15" }, // Cold Coffee
  { restaurantId: "r9", itemId: "r9-12" }, // Chocolate Fudge Cake
  { restaurantId: "r11", itemId: "r11-11" }, // Chicken Tikka
];

export default function PopularDishes() {
  const { addItem } = useCart();

  const dishes = picks
    .map(({ restaurantId, itemId }) => {
      const restaurant = restaurants.find((r) => r.id === restaurantId);
      const item = restaurant?.menu.find((m) => m.id === itemId);
      return restaurant && item ? { restaurant, item } : null;
    })
    .filter((d): d is NonNullable<typeof d> => d !== null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
            Craving something?
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            Popular Dishes Near You
          </h2>
        </div>
      </div>

      <div className="mt-6">
        <Slider itemClassName="w-64 shrink-0 sm:w-72">
          {dishes.map(({ restaurant, item }) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-neutral-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-neutral-200"
            >
              <Link href={`/restaurant/${restaurant.slug}`} className="block">
                <div className="relative h-44 w-full overflow-hidden">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="288px"
                      className="object-cover transition duration-500 group-hover:scale-110"
                    />
                  )}
                  <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-neutral-800 shadow">
                    <Star size={11} className="text-amber-500" fill="currentColor" />
                    {restaurant.rating}
                  </span>
                </div>
                <div className="p-4 pb-14">
                  <h3 className="font-bold text-neutral-900 line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-neutral-500 line-clamp-1">
                    {restaurant.name}
                  </p>
                  <p className="mt-2 text-lg font-extrabold text-primary-600">
                    {formatTaka(item.price)}
                  </p>
                </div>
              </Link>
              <button
                onClick={() => addItem(item, restaurant)}
                aria-label={`Add ${item.name} to cart`}
                className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-600/30 transition hover:scale-110 hover:bg-primary-700 active:scale-95"
              >
                <Plus size={20} />
              </button>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

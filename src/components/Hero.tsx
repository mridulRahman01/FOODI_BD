"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin } from "lucide-react";

export default function Hero() {
  const router = useRouter();
  const [location, setLocation] = useState("");

  const findFood = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/restaurants?type=delivery&search=${encodeURIComponent(location)}`);
  };

  return (
    <section className="bg-gradient-to-br from-primary-50 via-white to-primary-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Find Food <span className="text-primary-600">Fast, Fresh</span>
            <br />
            &amp; Right <span className="text-primary-600">To Your Door</span>
          </h1>
          <p className="mt-4 text-lg text-neutral-600">
            Order dishes from favorite restaurants near you.
          </p>

          <form
            onSubmit={findFood}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1 max-w-md">
              <MapPin
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-600"
              />
              <input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Enter your delivery location"
                className="w-full rounded-full border border-neutral-200 bg-white py-4 pl-12 pr-4 text-sm shadow-sm outline-none focus:border-primary-400"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-primary-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary-600/30 transition hover:bg-primary-700"
            >
              Find Food
            </button>
          </form>

          <div className="mt-8 flex items-center gap-6 text-sm text-neutral-500">
            <div>
              <span className="block text-2xl font-extrabold text-neutral-900">
                1,500+
              </span>
              Restaurants
            </div>
            <div className="h-8 w-px bg-neutral-200" />
            <div>
              <span className="block text-2xl font-extrabold text-neutral-900">
                100,000+
              </span>
              Food items
            </div>
            <div className="h-8 w-px bg-neutral-200" />
            <div>
              <span className="block text-2xl font-extrabold text-neutral-900">
                64
              </span>
              Districts
            </div>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
          <div className="absolute inset-4 rounded-full bg-primary-600/10" />
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80"
            alt="Delicious food platter"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 40vw"
            className="rounded-full object-cover shadow-2xl"
          />
          <div className="absolute -left-2 top-8 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <p className="text-xs font-semibold text-neutral-900">🚀 Super fast</p>
            <p className="text-xs text-neutral-500">Delivery in 30 min</p>
          </div>
          <div className="absolute -right-2 bottom-10 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <p className="text-xs font-semibold text-neutral-900">⭐ 4.8 rating</p>
            <p className="text-xs text-neutral-500">10k+ happy customers</p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, MapPin } from "lucide-react";
import { cities } from "@/lib/data";

export default function Cities() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? cities : cities.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
        All over Bangladesh
      </p>
      <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
        We deliver to:
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((city) => (
          <Link
            key={city.id}
            href={`/restaurants?city=${city.id}`}
            className="group relative h-44 overflow-hidden rounded-3xl shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-neutral-300 sm:h-52"
          >
            <Image
              src={city.image}
              alt={city.name}
              fill
              sizes="(max-width: 640px) 50vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition group-hover:from-black/85" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="flex items-center gap-1.5 text-lg font-extrabold text-white">
                <MapPin size={15} className="text-primary-400" />
                {city.name}
              </h3>
              <p className="text-xs font-medium text-white/80">
                {city.totalRestaurants} Restaurants
              </p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-center">
        <button
          onClick={() => setShowAll((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border-2 border-primary-600 px-6 py-3 text-sm font-bold text-primary-600 transition hover:-translate-y-0.5 hover:bg-primary-600 hover:text-white hover:shadow-lg hover:shadow-primary-600/30 active:scale-95"
        >
          {showAll ? "Show Less" : "Show More"}
          <ChevronDown
            size={16}
            className={`transition ${showAll ? "rotate-180" : ""}`}
          />
        </button>
      </div>
    </section>
  );
}

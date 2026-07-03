"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cities } from "@/lib/data";

export default function Cities() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? cities : cities.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h2 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
        We deliver to:
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((city) => (
          <Link
            key={city.id}
            href={`/restaurants?city=${city.id}`}
            className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-neutral-100 transition hover:shadow-lg"
          >
            <div className="relative h-36 w-full overflow-hidden sm:h-44">
              <Image
                src={city.image}
                alt={city.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="font-bold text-neutral-900">{city.name}</h3>
              <p className="text-sm text-neutral-500">
                {city.totalRestaurants} Restaurants
              </p>
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 text-center">
        <button
          onClick={() => setShowAll((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border-2 border-primary-600 px-6 py-3 text-sm font-bold text-primary-600 transition hover:bg-primary-50"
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

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin } from "lucide-react";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80",
    alt: "Delicious food platter",
  },
  {
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&q=80",
    alt: "Kacchi biryani",
  },
  {
    src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&q=80",
    alt: "Cheese burger",
  },
  {
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&q=80",
    alt: "Pizza",
  },
];

export default function Hero() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setSlide((s) => (s + 1) % heroImages.length),
      3500
    );
    return () => clearInterval(id);
  }, []);

  const findFood = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/restaurants?type=delivery&search=${encodeURIComponent(location)}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-50">
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-primary-100/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-primary-600 shadow-sm ring-1 ring-primary-100">
            🍽️ #1 Food delivery in Bangladesh
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight text-neutral-900 sm:text-5xl lg:text-6xl">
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
                className="w-full rounded-full border border-neutral-200 bg-white py-4 pl-12 pr-4 text-sm shadow-sm outline-none transition focus:border-primary-400 focus:shadow-md focus:shadow-primary-100"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-primary-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-primary-600/30 transition hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-600/40 active:scale-95"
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

        {/* Auto-rotating food slider */}
        <div className="animate-fade-up delay-200 relative mx-auto aspect-square w-full max-w-md lg:max-w-lg">
          <div className="absolute inset-4 rounded-full bg-primary-600/10" />
          <div className="absolute inset-0 overflow-hidden rounded-full shadow-2xl">
            {heroImages.map((img, i) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                sizes="(max-width: 1024px) 90vw, 40vw"
                className={`object-cover transition-opacity duration-1000 ${
                  slide === i ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>

          {/* slide dots */}
          <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {heroImages.map((_, i) => (
              <button
                key={i}
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setSlide(i)}
                className={`h-2.5 rounded-full transition-all ${
                  slide === i
                    ? "w-7 bg-primary-600"
                    : "w-2.5 bg-white/90 shadow hover:bg-primary-200"
                }`}
              />
            ))}
          </div>

          <div className="animate-float absolute -left-2 top-8 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <p className="text-xs font-semibold text-neutral-900">🚀 Super fast</p>
            <p className="text-xs text-neutral-500">Delivery in 30 min</p>
          </div>
          <div className="animate-float-delayed absolute -right-2 bottom-10 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <p className="text-xs font-semibold text-neutral-900">⭐ 4.8 rating</p>
            <p className="text-xs text-neutral-500">10k+ happy customers</p>
          </div>
        </div>
      </div>
    </section>
  );
}

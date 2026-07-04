import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Cities from "@/components/Cities";
import Cuisines from "@/components/Cuisines";
import PartnerCTA from "@/components/PartnerCTA";
import AppDownload from "@/components/AppDownload";
import RestaurantCard from "@/components/RestaurantCard";
import PopularDishes from "@/components/PopularDishes";
import Slider from "@/components/Slider";
import { restaurants } from "@/lib/data";

export default function Home() {
  const popular = restaurants.slice(0, 8);

  return (
    <>
      <Hero />
      <Features />
      <PopularDishes />

      {/* Popular restaurants slider */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
              Loved by everyone
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
              Popular Restaurants
            </h2>
          </div>
          <Link
            href="/restaurants"
            className="group flex items-center gap-1 text-sm font-bold text-primary-600 transition hover:text-primary-700"
          >
            View all
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="mt-6">
          <Slider itemClassName="w-80 shrink-0 py-2">
            {popular.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </Slider>
        </div>
      </section>

      <Cuisines />
      <Cities />
      <PartnerCTA />
      <AppDownload />
    </>
  );
}

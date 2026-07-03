import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Cities from "@/components/Cities";
import Cuisines from "@/components/Cuisines";
import PartnerCTA from "@/components/PartnerCTA";
import AppDownload from "@/components/AppDownload";
import RestaurantCard from "@/components/RestaurantCard";
import { restaurants } from "@/lib/data";

export default function Home() {
  const popular = restaurants.slice(0, 6);

  return (
    <>
      <Hero />
      <Features />

      {/* Popular restaurants */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
            Popular Restaurants
          </h2>
          <Link
            href="/restaurants"
            className="flex items-center gap-1 text-sm font-bold text-primary-600 hover:text-primary-700"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((r) => (
            <RestaurantCard key={r.id} restaurant={r} />
          ))}
        </div>
      </section>

      <Cuisines />
      <Cities />
      <PartnerCTA />
      <AppDownload />
    </>
  );
}

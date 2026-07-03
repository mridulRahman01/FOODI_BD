import Image from "next/image";
import Link from "next/link";
import { Clock, Star, Bike } from "lucide-react";
import { Restaurant } from "@/lib/types";
import { cuisines, formatTaka } from "@/lib/data";

export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const cuisineNames = restaurant.cuisines
    .map((id) => cuisines.find((c) => c.id === id)?.name)
    .filter(Boolean)
    .join(" • ");

  return (
    <Link
      href={`/restaurant/${restaurant.slug}`}
      className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-neutral-100 transition hover:shadow-xl"
    >
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        {restaurant.promo && (
          <span className="absolute left-3 top-3 rounded-full bg-primary-600 px-3 py-1 text-xs font-bold text-white shadow">
            {restaurant.promo}
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-neutral-900 line-clamp-1">
            {restaurant.name}
          </h3>
          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-green-50 px-2 py-0.5 text-xs font-bold text-green-700">
            <Star size={12} fill="currentColor" />
            {restaurant.rating}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-neutral-500 line-clamp-1">{cuisineNames}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-neutral-600">
          <span className="flex items-center gap-1">
            <Clock size={13} className="text-primary-600" />
            {restaurant.deliveryTime}
          </span>
          <span className="flex items-center gap-1">
            <Bike size={13} className="text-primary-600" />
            {formatTaka(restaurant.deliveryFee)}
          </span>
          <span className="ml-auto text-neutral-400">
            Min {formatTaka(restaurant.minOrder)}
          </span>
        </div>
      </div>
    </Link>
  );
}

import { Suspense } from "react";
import RestaurantsClient from "./RestaurantsClient";

export const metadata = {
  title: "Food Delivery, Pick-up & Dine-in | Foodi",
};

export default function RestaurantsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20 text-center text-neutral-400">
          Loading restaurants…
        </div>
      }
    >
      <RestaurantsClient />
    </Suspense>
  );
}

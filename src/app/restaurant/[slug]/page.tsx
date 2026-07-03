import { notFound } from "next/navigation";
import { getRestaurantBySlug, restaurants } from "@/lib/data";
import RestaurantDetail from "./RestaurantDetail";

export function generateStaticParams() {
  return restaurants.map((r) => ({ slug: r.slug }));
}

export default async function RestaurantPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const restaurant = getRestaurantBySlug(slug);
  if (!restaurant) notFound();

  return <RestaurantDetail restaurant={restaurant} />;
}

import { Bike, MapPinned, Store } from "lucide-react";

const features = [
  {
    icon: Bike,
    title: "Super fast Delivery",
    subTitle:
      "Faster than your cravings can blink. Experience the super-fast delivery and get fresh food.",
  },
  {
    icon: MapPinned,
    title: "Live Order Tracking",
    subTitle:
      "Track your order while it is delivered to your doorstep from the restaurant.",
  },
  {
    icon: Store,
    title: "Your Favorite Restaurants",
    subTitle:
      "Find the best and nearest top your favorite restaurants from your selected location.",
  },
];

export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="group flex flex-col items-center rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-neutral-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-neutral-200 hover:ring-primary-100"
          >
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 transition duration-300 group-hover:scale-110 group-hover:bg-primary-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary-600/30">
              <f.icon size={32} strokeWidth={1.8} />
            </div>
            <h3 className="text-lg font-bold text-neutral-900">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              {f.subTitle}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

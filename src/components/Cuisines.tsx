import Image from "next/image";
import Link from "next/link";
import { cuisines } from "@/lib/data";

export default function Cuisines() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h2 className="text-2xl font-extrabold text-neutral-900 sm:text-3xl">
        Favourite Cuisines
      </h2>
      <div className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-10">
        {cuisines.map((c) => (
          <Link
            key={c.id}
            href={`/restaurants?cuisine=${c.id}`}
            className="group flex flex-col items-center gap-2 text-center"
          >
            <div className="relative h-20 w-20 overflow-hidden rounded-full ring-2 ring-transparent transition group-hover:ring-primary-600 sm:h-24 sm:w-24">
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="96px"
                className="object-cover transition duration-300 group-hover:scale-110"
              />
            </div>
            <span className="text-sm font-semibold text-neutral-700 group-hover:text-primary-600">
              {c.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

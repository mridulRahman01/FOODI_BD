import Image from "next/image";
import Link from "next/link";
import Slider from "./Slider";
import { cuisines } from "@/lib/data";

export default function Cuisines() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-sm font-bold uppercase tracking-wider text-primary-600">
        What are you in the mood for?
      </p>
      <h2 className="mt-1 text-2xl font-extrabold text-neutral-900 sm:text-3xl">
        Favourite Cuisines
      </h2>
      <div className="mt-6">
        <Slider itemClassName="w-24 shrink-0 sm:w-28">
          {cuisines.map((c) => (
            <Link
              key={c.id}
              href={`/restaurants?cuisine=${c.id}`}
              className="group flex flex-col items-center gap-2.5 text-center"
            >
              <div className="relative h-20 w-20 overflow-hidden rounded-full shadow-sm ring-2 ring-transparent transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-primary-200 group-hover:ring-primary-600 sm:h-24 sm:w-24">
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="96px"
                  className="object-cover transition duration-500 group-hover:scale-115"
                />
              </div>
              <span className="text-sm font-semibold text-neutral-700 transition group-hover:text-primary-600">
                {c.name}
              </span>
            </Link>
          ))}
        </Slider>
      </div>
    </section>
  );
}

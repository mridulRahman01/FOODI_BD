import Image from "next/image";
import Link from "next/link";

export default function PartnerCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Restaurant partner */}
        <div className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-neutral-100 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-neutral-200 sm:flex-row">
          <div className="relative h-48 w-full shrink-0 sm:h-auto sm:w-2/5">
            <Image
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
              alt="Restaurant partner"
              fill
              sizes="(max-width: 640px) 100vw, 20vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-6">
            <h3 className="text-xl font-extrabold text-neutral-900">
              List Your Restaurant on Foodi
            </h3>
            <p className="text-sm leading-relaxed text-neutral-500">
              Would you like millions of new customers to enjoy your amazing
              food and groceries? Let&apos;s start our partnership today!
            </p>
            <Link
              href="/signup"
              className="mt-1 w-fit rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-600/30 active:scale-95"
            >
              Become a Partner
            </Link>
          </div>
        </div>

        {/* Rider */}
        <div className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-neutral-100 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-neutral-200 sm:flex-row">
          <div className="relative h-48 w-full shrink-0 sm:h-auto sm:w-2/5">
            <Image
              src="https://images.unsplash.com/photo-1526367790999-0150786686a2?w=800&q=80"
              alt="Delivery rider"
              fill
              sizes="(max-width: 640px) 100vw, 20vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-col justify-center gap-3 p-6">
            <h3 className="text-xl font-extrabold text-neutral-900">
              Become A Foodi Hero
            </h3>
            <p className="text-sm leading-relaxed text-neutral-500">
              Are you a man of speed and a master of navigation? Become a Foodi
              Hero and earn up to 25,000 TK each month while spreading joy to
              the doorsteps.
            </p>
            <Link
              href="/signup"
              className="mt-1 w-fit rounded-full bg-primary-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-600/30 active:scale-95"
            >
              Become a Hero
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

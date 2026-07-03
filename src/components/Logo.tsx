import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-1 shrink-0">
      <span className="bg-primary-600 text-white font-extrabold text-xl px-2.5 py-1 rounded-lg leading-none">
        f
      </span>
      <span
        className={`font-extrabold text-2xl tracking-tight ${
          light ? "text-white" : "text-neutral-900"
        }`}
      >
        foodi
      </span>
    </Link>
  );
}

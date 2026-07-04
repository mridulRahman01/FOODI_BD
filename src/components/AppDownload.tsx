import { Apple, Play, QrCode } from "lucide-react";

export default function AppDownload() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="overflow-hidden rounded-[2rem] bg-primary-600 p-8 sm:p-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div className="text-white">
            <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">
              For better experience,
              <br />
              Download the Foodi app now
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#"
                className="flex items-center gap-3 rounded-xl bg-black px-5 py-3 transition duration-300 hover:-translate-y-1 hover:bg-neutral-800 hover:shadow-xl hover:shadow-black/30 active:scale-95"
              >
                <Play size={24} fill="currentColor" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] uppercase tracking-wide text-neutral-300">
                    Get it on
                  </span>
                  <span className="block text-sm font-bold">Google Play</span>
                </span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 rounded-xl bg-black px-5 py-3 transition duration-300 hover:-translate-y-1 hover:bg-neutral-800 hover:shadow-xl hover:shadow-black/30 active:scale-95"
              >
                <Apple size={26} fill="currentColor" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] uppercase tracking-wide text-neutral-300">
                    Download on the
                  </span>
                  <span className="block text-sm font-bold">App Store</span>
                </span>
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="flex flex-col items-center gap-3 rounded-3xl bg-white p-6 shadow-xl transition duration-300 hover:rotate-2 hover:scale-105">
              <QrCode size={140} className="text-neutral-900" strokeWidth={1} />
              <p className="text-sm font-bold text-neutral-900">
                Scan to Download
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

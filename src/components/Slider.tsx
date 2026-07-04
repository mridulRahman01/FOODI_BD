"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Horizontal scroll-snap slider with arrow controls that appear only
 * when there is content to scroll to in that direction.
 */
export default function Slider({
  children,
  itemClassName = "",
}: {
  children: React.ReactNode[];
  itemClassName?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el?.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const animRef = useRef<number>(0);

  // rAF-driven scroll: immune to the browser cancelling smooth scrolls
  // when focus/page scrolling happens at the same time.
  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    cancelAnimationFrame(animRef.current);
    const start = el.scrollLeft;
    const max = el.scrollWidth - el.clientWidth;
    const target = Math.max(0, Math.min(max, start + dir * el.clientWidth * 0.8));
    const duration = 380;
    const t0 = performance.now();
    const ease = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      el.scrollLeft = start + (target - start) * ease(p);
      if (p < 1) animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);
  };

  return (
    <div className="group/slider relative">
      <div
        ref={trackRef}
        className="no-scrollbar flex snap-x snap-proximity gap-5 overflow-x-auto pb-2"
      >
        {children.map((child, i) => (
          <div key={i} className={`snap-start ${itemClassName}`}>
            {child}
          </div>
        ))}
      </div>

      <button
        type="button"
        aria-label="Scroll left"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => scroll(-1)}
        className={`absolute -left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-700 shadow-lg ring-1 ring-neutral-100 transition hover:bg-primary-600 hover:text-white active:scale-90 sm:flex ${
          canLeft ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        aria-label="Scroll right"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => scroll(1)}
        className={`absolute -right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-700 shadow-lg ring-1 ring-neutral-100 transition hover:bg-primary-600 hover:text-white active:scale-90 sm:flex ${
          canRight ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ChevronRight size={22} />
      </button>
    </div>
  );
}

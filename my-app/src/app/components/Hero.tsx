"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const phrases = [
  "For the days that pass, and the feelings that stay.",
  "Someday, this will be the part you miss.",
  "Every version of you deserves to be remembered.",
  "A little piece of forever, just as it was.",
];

const INTERVAL = 5500;
const FADE_DURATION = 650;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);

      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % phrases.length);
        setVisible(true);
      }, FADE_DURATION);
    }, INTERVAL);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#24201c] text-[#f5f0e8]"
    >
      {/* Background photo */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/hero.jpg"
          alt="Cinematic photography by Kate Kruhlyak"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Cinematic color grading */}
      <div className="absolute inset-0 -z-10 bg-[#211a16]/40" />

      {/* Soft vignette */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 15%, rgba(15,12,10,0.65) 100%)",
        }}
      />

      {/* Film grain */}
      <div
        className="pointer-events-none absolute inset-0 z-20 opacity-[0.12]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-32 text-center">
        {/* Brand */}
        <p className="mb-12 text-[10px] uppercase tracking-[0.4em] text-[#e7d6c5] md:text-xs">
          Kate Kruhlyak Photography
        </p>

        {/* Main heading */}
        <h1 className="text-[clamp(3.3rem,8vw,7.5rem)] font-normal leading-[1.08] tracking-[-0.045em]">
          The beauty of
          <span className="block italic text-[#e4cbb5]">what remains.</span>
        </h1>

        {/* Animated subheading */}
        <div className="mt-9 flex h-20 max-w-2xl items-center justify-center md:h-16">
          <p
            className={`text-sm font-light leading-relaxed tracking-[0.09em] text-[#f2e9df] transition-all duration-700 ease-in-out md:text-lg ${
              visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            {phrases[index]}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row">
          <a
            href="#portfolio"
            className="border border-[#f5f0e8]/80 px-9 py-4 text-[11px] uppercase tracking-[0.2em] transition-colors duration-500 hover:bg-[#f5f0e8] hover:text-[#211a16]"
          >
            Explore the stories
          </a>

          <a
            href="#contact"
            className="px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-[#f5f0e8] underline decoration-[#f5f0e8]/50 underline-offset-8 transition-opacity hover:opacity-65"
          >
            Tell me yours
          </a>
        </div>
      </div>

      {/* Bottom label */}
      <div className="absolute bottom-9 left-1/2 z-10 -translate-x-1/2">
        <p className="whitespace-nowrap text-[9px] uppercase tracking-[0.35em] text-[#f2e9df]/70">
          An ode to the fleeting
        </p>
      </div>
    </section>
  );
}

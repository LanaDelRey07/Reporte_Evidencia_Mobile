"use client";

import Image from "next/image";

interface HeroSectionProps {
  onReport: () => void;
  visible: boolean;
}

export default function HeroSection({ onReport, visible }: HeroSectionProps) {
  return (
    <section
      className={`fixed inset-0 z-40 flex flex-col items-center justify-center bg-bg px-6 transition-all duration-500 md:px-12 lg:px-24 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-8 pointer-events-none"
      }`}
    >
      <div className="flex w-full max-w-lg flex-col items-center gap-6 text-center md:max-w-xl md:gap-8 lg:max-w-2xl">
        <div className="relative h-24 w-24 md:h-32 md:w-32 lg:h-36 lg:w-36">
          <Image
            src="/remove-bg.png"
            alt="Logo"
            fill
            sizes="(max-width: 768px) 96px, (max-width: 1024px) 128px, 144px"
            className="object-contain"
            priority
          />
        </div>
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-text md:text-4xl lg:text-5xl">
          Reporta tu Evidencia en protestas sociales
        </h1>
        <p className="text-sm font-medium tracking-wide text-gold md:text-base">
          Garantizando la libertad de expresión (Art. 21 CPE)
        </p>
        <p className="max-w-md text-sm leading-relaxed text-text/70 md:text-base">
          Tu voz importa. Documenta y comparte de forma segura.
        </p>
        <button
          onClick={onReport}
          className="mt-2 w-full max-w-xs rounded-xl bg-gold px-8 py-4 text-lg font-bold text-white shadow-lg shadow-gold/30 transition-all duration-200 hover:brightness-110 active:scale-[0.97] md:py-5 md:text-xl"
        >
          Reportar
        </button>
      </div>
    </section>
  );
}
"use client";

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import LegalText from "@/components/LegalText";
import ReportForm from "@/components/ReportForm";
import { ThemeInitializer } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  const [showHero, setShowHero] = useState(true);

  return (
    <ThemeInitializer>
      <ThemeToggle />
      <main className="min-h-dvh bg-bg text-text">
        <HeroSection
          onReport={() => setShowHero(false)}
          visible={showHero}
        />
        <div
          className={`transition-all duration-500 ${
            showHero ? "opacity-0 pointer-events-none" : "opacity-100 pointer-events-auto"
          }`}
        >
          <div className="mx-auto flex min-h-dvh max-w-lg flex-col px-5 pb-12 pt-16 md:max-w-2xl md:px-8 lg:max-w-4xl lg:px-16">
            <LegalText />
            <div className="mt-6 md:mt-8">
              <div className="rounded-2xl border border-nav-border bg-gray-custom/60 p-5 shadow-sm md:p-8 lg:p-10">
                <ReportForm />
              </div>
            </div>
          </div>
        </div>
      </main>
    </ThemeInitializer>
  );
}

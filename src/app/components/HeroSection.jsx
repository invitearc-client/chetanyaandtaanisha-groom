"use client";

import { useState } from "react";
import LadkeDetails from "../components/LadkeDetails";
import RoseHeroTemp from "../components/RoseHeroTemp";
import BottomNavigation from "../components/BottomNavigation";
import MarriageCountdown from "../components/MarriageCountdown";
import ScratchText from "../components/ScratchText";

export default function HeroSection() {
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col overflow-x-clip"
    >
      {/* BACKGROUND */}
      <div
        className=" absolute inset-0 z-0 w-full
    bg-[#faf4e8]
    bg-[url('/assets/stock_mobile_bg3n2.webp')]
    lg:bg-[url('/assets/stock_bg2.webp')]
    bg-top bg-no-repeat
    bg-[length:100%_auto]
    lg:bg-[length:100%_auto]"
      />
      <div className="pointer-events-none fixed inset-0 z-20 h-screen w-screen">
        <RoseHeroTemp />
      </div>
      {/* ================= CONTENT ================= */}

      <div className="relative z-10 flex w-full flex-1 flex-col items-center  pt-6 md:pt-10  sm:px-8 md:px-2 lg:px-6">
        {/* ================= GANESH ================= */}
        <div className=" flex justify-center md:mt-4 lg:mt-8">
          <img
            src="/assets/ganesh.png"
            alt="Shree Ganesh"
            className="w-[80px] sm:w-[65px] md:w-[90px] lg:w-[150px]"
          />
        </div>

        <div className="mt-8 flex flex-col items-center text-center md:mt-18 lg:mt-24">
          <img
            src="/assets/logo.png"
            alt="Wedding Logo"
            className="w-[150px]  md:w-[180px] lg:w-[280px]"
          />
        </div>

        <div className="mt-90 flex w-full max-w-[500px] flex-col items-center justify-center gap-4 md:mt-220 lg:mt-160 3xl:mt-220">
          <ScratchText onReveal={() => setRevealed(true)} />

          {revealed && (
            <div className="countdown-fade-in">
              <MarriageCountdown />
            </div>
          )}
        </div>

        {/* ================= BUTTONS ================= */}
        <div className="mt-20   items-center justify-center  md:gap-4 flex-row mb-10">
          <LadkeDetails />
        </div>
      </div>

      <BottomNavigation />
    </section>
  );
}

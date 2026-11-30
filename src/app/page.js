
"use client";

import { useEffect, useState, useRef } from "react";
import HeroSection from "./components/HeroSection";
import IntroVideo from "./components/IntroVideo";
export default function Home() {

// const [showScroll, setShowScroll] = useState(true);

// useEffect(() => {
//   const handleScroll = () => {
//     setShowScroll(window.scrollY < 20);
//   };

//   window.addEventListener("scroll", handleScroll, { passive: true });

//   handleScroll();

//   return () => {
//     window.removeEventListener("scroll", handleScroll);
//   };
// }, []);





  const audioRef = useRef(null);
  const startedRef = useRef(false);

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const playAudio = async (audio) => {
    if (!audio) return;

    try {
      audio.volume = 0.3;
      await audio.play();
      startedRef.current = true;
      setStarted(true);
      setPlaying(true);
    } catch (err) {
      console.log("Audio play failed:", err);
      setPlaying(false);
    }
  };

  const startMusic = async () => {
    const audio = audioRef.current;

    if (!audio || startedRef.current) return;

    await playAudio(audio);
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      await playAudio(audio);
    }
  };

  useEffect(() => {
    const handler = () => {
      startMusic();
    };

    window.addEventListener("click", handler);

    return () => {
      window.removeEventListener("click", handler);
    };
  }, []);

  return (
    <>
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleMusic();
        }}
        className="fixed top-4 right-4 z-50 bg-[#B35800] text-white px-3 py-2 rounded-xl text-xl"
      >
        {playing ? "⏸" : "▶"}
      </button>

      <audio
        ref={audioRef}
        src="/assets/ladka.mp3"
        loop
        preload="auto"
        playsInline
      />
<IntroVideo onFinish={() => setIntroDone(true)} />


  {/* <div className="fixed top-20 right-2 z-50 flex flex-col items-center">
  <button
    type="button"
    onClick={() => {
      window.scrollBy({
        top: window.innerHeight * 0.7,
        behavior: "smooth",
      });
    }}
    className="flex flex-col items-center gap-2 text-[#fff]"
    aria-label="Scroll down to explore"
  >
    <span className="flex h-16 w-6 items-center justify-center rounded-full border-2 border-[#C14405] bg-[#C14405] cursor-pointer">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m7 10 5 5 5-5" />
        <path d="m7 5 5 5 5-5" />
      </svg>
    </span>

    <span className="animate-pulse text-[12px] tracking-[2px] poppins-bold  font-bold text-[#C14405]">
      SCROLL <br /> DOWN
    </span>
   
  </button>

</div> */}


      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <HeroSection />
      </div>
    </>
  );
}

"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Headline from "./HeadLine";
import Stats from "./Stats";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const rocketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.to(rocketRef.current, {
      x: window.innerWidth,
      rotate: 45,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.5,
      },
    });

    gsap.to(".headline-wrap", {
      y: -150,
      opacity: 0,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "60% top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex flex-col justify-center items-center overflow-hidden bg-black"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-orange-500 opacity-10 rounded-full blur-[150px]" />

      <div className="headline-wrap flex flex-col items-center z-10">
        <Headline />
        <Stats />
      </div>

      <div
        ref={rocketRef}
        className="absolute left-1/4 bottom-20 text-[140px] z-10"
        style={{ willChange: "transform" }}
      >
        🚀
      </div>

    
      <div className="absolute bottom-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-40" />

      <div className="absolute bottom-8 right-8 text-zinc-500 text-sm tracking-widest animate-bounce">
        SCROLL ↓
      </div>
    </section>
  );
}
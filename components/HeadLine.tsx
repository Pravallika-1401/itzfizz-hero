"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Headline() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.from(headlineRef.current, {
      opacity: 0,
      y: 60,
      duration: 1.4,
      ease: "power3.out",
    });
  }, []);

  return (
    <h1
      ref={headlineRef}
      className="relative z-10 text-3xl md:text-6xl font-bold tracking-[0.3em] text-center text-white uppercase"
    >
      W E L C O M E &nbsp; I T Z F I Z Z
    </h1>
  );
}
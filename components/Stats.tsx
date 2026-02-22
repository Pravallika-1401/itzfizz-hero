"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const stats = [
  { value: "98%", label: "Client Satisfaction" },
  { value: "150+", label: "Projects Delivered" },
  { value: "5x", label: "Average ROI" },
  { value: "24/7", label: "Support" },
];

export default function Stats() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = statsRef.current?.querySelectorAll(".stat-item");
    gsap.from(items!, {
      opacity: 0,
      y: 30,
      stagger: 0.2,
      delay: 0.8,
      duration: 0.8,
      ease: "power2.out",
    });
  }, []);

  return (
    <div
      ref={statsRef}
      className="relative z-10 mt-12 flex flex-wrap justify-center gap-10"
    >
      {stats.map((stat, i) => (
        <div key={i} className="stat-item text-center">
          <p className="text-4xl font-extrabold text-orange-400">
            {stat.value}
          </p>
          <p className="text-sm text-zinc-400 mt-1 tracking-widest uppercase">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
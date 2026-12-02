"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useKaro } from "./KaroContext";

export function Preloader() {
  const { markAppLoaded } = useKaro();
  const [done, setDone] = useState(false);
  const [wink, setWink] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const blueCurtainRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const seen = window.sessionStorage.getItem("agrima-preloaded");
    if (seen) {
      const rafId = window.requestAnimationFrame(() => {
        setDone(true);
        markAppLoaded();
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    const winkTimer = window.setInterval(() => {
      setWink((w) => !w);
    }, 320);

    const tl = gsap.timeline({
      onComplete: () => {
        window.clearInterval(winkTimer);
        window.sessionStorage.setItem("agrima-preloaded", "1");
        setDone(true);
        markAppLoaded();
      },
    });

    tl.to(barRef.current, {
      scaleX: 1,
      duration: 0.6,
      ease: "power2.inOut",
    })
      .to(
        blueCurtainRef.current,
        {
          yPercent: 0,
          duration: 0.42,
          ease: "expo.inOut",
        },
        "-=0.05"
      )
      .to(
        boxRef.current,
        {
          backgroundColor: "#ffffff",
          borderRadius: "24px",
          padding: "20px",
          duration: 0.28,
          ease: "power2.out",
        },
        "<0.1"
      )
      .call(() => {
        markAppLoaded();
      })
      .to(containerRef.current, {
        yPercent: -100,
        duration: 0.65,
        delay: 0.08,
        ease: "expo.inOut",
      });

    return () => {
      window.clearInterval(winkTimer);
      tl.kill();
    };
  }, [markAppLoaded]);

  if (done) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10002] flex flex-col items-center justify-center bg-white text-black select-none overflow-hidden"
    >
      <div
        ref={blueCurtainRef}
        className="absolute inset-0 bg-[#0012FF]"
        style={{ transform: "translateY(100%)" }}
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <span className="text-details tracking-tight uppercase">
          [ A TASTEFUL MARKETER ]
        </span>

        <div ref={boxRef} className="flex items-center justify-center">
          <img
            src="/images/agrima-cat.jpg"
            alt="Agrima Cat Mascot"
            className={`w-[116px] h-[116px] landscape:w-[9.5svw] landscape:h-[9.5svw] object-contain mix-blend-multiply transition-transform duration-150 ${
              wink ? "-translate-y-1 scale-[1.03]" : "translate-y-0 scale-100"
            }`}
          />
        </div>

        <span className="text-details tracking-tight uppercase">
          [ AGRIMA DWIVEDI ]
        </span>
      </div>

      <div className="absolute bottom-[3.2svh] left-0 right-0 z-10 flex flex-col items-center">
        <span className="text-details tracking-tight uppercase font-bold mb-3">
          LOADING
        </span>
      </div>
      <div
        ref={barRef}
        className="absolute bottom-0 left-0 right-0 z-20 h-[14px] bg-[#0012FF] origin-left"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

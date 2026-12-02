"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";
import { useKaro } from "./KaroContext";

const YOUTUBE_VIDEO_ID = "Paeq1zyeDFA";
const YOUTUBE_EMBED_SRC = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?si=LU4E4dNsj5IGXHMn&autoplay=1&rel=0`;

export function StudioReelSection() {
  const { setCursorHoverLabel, setIsCursorHidden } = useKaro();
  const [isPlaying, setIsPlaying] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const iconWrapRef = useRef<HTMLDivElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);
  const triPathRef = useRef<SVGPathElement>(null);
  const hoverTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (isPlaying) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (posterRef.current && stageRef.current) {
        gsap.set(posterRef.current, { scale: 1.09 });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: stageRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          })
          .fromTo(
            posterRef.current,
            { yPercent: -5 },
            { yPercent: 5, ease: "none" }
          );
      }

      if (
        iconWrapRef.current &&
        posterRef.current &&
        triPathRef.current &&
        circlePathRef.current
      ) {
        // Exact karocrafts.com BD3kpPFe.js paused timeline driven via expo.out
        hoverTlRef.current = gsap
          .timeline({ paused: true, defaults: { ease: "none", duration: 0.7 } })
          .to(iconWrapRef.current, { scale: 1.1 })
          .from(posterRef.current, { scale: 1.13 }, "<")
          .to(
            triPathRef.current,
            { scale: 1.1, fill: "#FFFFFF", transformOrigin: "center" },
            "<"
          )
          .to(circlePathRef.current, { stroke: "#FFFFFF" }, "<")
          .addLabel("end");
      }
    }, stageRef);

    return () => {
      hoverTlRef.current = null;
      ctx.revert();
    };
  }, [isPlaying]);

  const handleClose = useCallback(() => {
    setIsPlaying(false);
    setIsCursorHidden(false);
  }, [setIsCursorHidden]);

  useEffect(() => {
    if (!isPlaying) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isPlaying, handleClose]);

  useEffect(() => {
    return () => {
      setIsCursorHidden(false);
    };
  }, [setIsCursorHidden]);

  const handleOpen = (viaPointer = false) => {
    setCursorHoverLabel(null);
    if (viaPointer) {
      setIsCursorHidden(true);
    }
    setIsPlaying(true);
  };

  return (
    <section
      aria-label="Behind the Work Video"
      className="relative z-10 w-full my-[8svh] landscape:my-[13svh] px-(--grid-margin)"
    >
      <div
        ref={stageRef}
        onMouseLeave={() => setIsCursorHidden(false)}
        className="relative w-full landscape:w-12/16 landscape:mx-auto aspect-[16/10] sm:aspect-video max-h-[82svh] overflow-hidden bg-black border border-black"
      >
        {!isPlaying ? (
          /* ==================== POSTER STATE (Exact karocrafts BD3kpPFe.js SVG + GSAP) ==================== */
          <div
            role="button"
            tabIndex={0}
            aria-label="Play Behind the Work Video"
            onClick={() => handleOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleOpen(false);
              }
            }}
            onMouseEnter={() => {
              setCursorHoverLabel("PLAY VIDEO");
              hoverTlRef.current?.tweenTo("end", { ease: "expo.out" });
            }}
            onMouseLeave={() => {
              setCursorHoverLabel(null);
              hoverTlRef.current?.tweenTo(0, { ease: "expo.out" });
            }}
            className="relative w-full h-full cursor-pointer select-none overflow-hidden"
          >
            <img
              ref={posterRef}
              src="/images/work/bl-pr-video.png"
              alt="Bluelearn PR announcement brand film by Agrima Dwivedi"
              className="w-full h-full object-cover will-change-transform"
            />

            {/* Signature subtle dark camcorder fisheye corner vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 84% 84% at 50% 50%, rgba(0,0,0,0.06) 50%, rgba(0,0,0,0.72) 88%, #000000 100%)",
              }}
            />

            {/* Centered Upper Headline matching [studio karo] tour */}
            <div className="pointer-events-none absolute inset-x-0 top-[24%] sm:top-[22%] flex justify-center px-4 z-10">
              <h2 className="text-center font-bold text-white text-[11.2vw] sm:text-[8.6vw] landscape:text-[6.8vw] leading-[0.84] tracking-[-0.075em] drop-shadow-[0_6px_28px_rgba(0,0,0,0.42)]">
                [behind the] work
              </h2>
            </div>

            {/* Exact karocrafts Play Icon SVG (#cecece -> #FFFFFF + scale 1.1 on expo.out) */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
              <div
                ref={iconWrapRef}
                className="w-[14vw] sm:w-[9vw] landscape:w-[6.07vw]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 111 111">
                  <path
                    ref={circlePathRef}
                    fill="none"
                    stroke="#cecece"
                    strokeMiterlimit="10"
                    strokeWidth="4px"
                    d="M3,55.25C2.68,26.78,26.22,3.19,55.22,2.92s52.46,23,52.86,52.58c.4,28.68-23.15,52.5-52.2,52.76A52.41,52.41,0,0,1,3,55.25Z"
                  />
                  <path
                    ref={triPathRef}
                    fill="#cecece"
                    d="M82.16,55.57,41.07,80.28V30.86Z"
                  />
                </svg>
              </div>
            </div>

            {/* Minimal Camcorder REC Bar */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between text-[11px] sm:text-details font-bold uppercase tracking-tight text-white/90 z-10">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0012FF] animate-pulse" />
                <span>BLUELEARN PR FILM · 27K VIEWS</span>
              </span>
              <span className="hidden sm:inline">[ CLICK TO PLAY ]</span>
            </div>
          </div>
        ) : (
          /* ==================== ACTIVE YOUTUBE EMBED ==================== */
          <div className="relative w-full h-full bg-black">
            <div
              className="w-full h-full"
              onMouseEnter={() => setIsCursorHidden(true)}
              onMouseLeave={() => setIsCursorHidden(false)}
            >
              <iframe
                src={YOUTUBE_EMBED_SRC}
                title="Agrima Dwivedi — Behind the Work"
                className="w-full h-full border-0 block"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <button
              type="button"
              onClick={handleClose}
              onMouseEnter={() => setIsCursorHidden(false)}
              aria-label="Close video player"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-30 inline-flex items-center gap-1.5 bg-black/80 hover:bg-[#0012FF] text-white border border-white/30 rounded-full px-3 py-1.5 text-details font-bold uppercase tracking-tight transition-colors"
            >
              <span>CLOSE</span>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

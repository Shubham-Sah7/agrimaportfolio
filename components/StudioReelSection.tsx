"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
} from "lucide-react";
import { useKaro } from "./KaroContext";

interface ReelChapter {
  index: string;
  pillar: string;
  headline: string;
  subline: string;
  proofLabel: string;
  proofId?: string;
  bgAccent: string;
  highlights: string[];
}

const REEL_CHAPTERS: ReelChapter[] = [
  {
    index: "01 / 04",
    pillar: "01 / GET FOUND",
    headline: "Google Search & AI Discovery (GEO)",
    subline:
      "Diagnosing funnel leaks and compounding organic search visibility into qualified leads and revenue.",
    proofLabel: "Traffic Case Studies",
    proofId: "traffic-case-studies",
    bgAccent: "#0012FF",
    highlights: [
      "Bottom-of-funnel commercial search clusters",
      "AI-citation-ready structured brand pages (GEO)",
      "Growth Consulting with Shreyans Sancheti (Linkrunner.io)",
    ],
  },
  {
    index: "02 / 04",
    pillar: "02 / MAKE YOUR CASE",
    headline: "Bluelearn PR Video & GFF Landing Page",
    subline:
      "Distilling complex products into unmistakable positioning, launch scripts, and conversion messaging.",
    proofLabel: "BL PR Video & GFF Page",
    proofId: "bl-pr-video",
    bgAccent: "#111115",
    highlights: [
      "Opening hook & narrative direction for Bluelearn PR Video",
      "Above-the-fold conversion rewrite for GFF Landing Page",
      "Highlighted by Yashvi Dhruv (@Offline Air · 13.2K Twitter)",
    ],
  },
  {
    index: "03 / 04",
    pillar: "03 / MAKE IT LOVED",
    headline: "GFF Booth, Merch, Newsletter & LinkedIn",
    subline:
      "Translating the 'why' behind your brand into memorable physical booths, packaging, and viral social moments.",
    proofLabel: "GFF Booth & Merch",
    proofId: "gff-booth-merch",
    bgAccent: "#78040C",
    highlights: [
      "Tactile booth storytelling & merch people actually keep",
      "Breakout LinkedIn distribution (Siddhartha Kathpalia · 12.7K)",
      "Editorial newsletter system designed for real readers",
    ],
  },
  {
    index: "04 / 04",
    pillar: "PROCESS · ZERO AI SLOP",
    headline: "My marketing brain + AI. In that order.",
    subline:
      "3 years growing businesses pre-AI. Strategy and funnel truth first — ChatGPT, Claude, Claude Design & Gemini to ship faster.",
    proofLabel: "View Full Work Archive",
    proofId: "linkedin-growth",
    bgAccent: "#0012FF",
    highlights: [
      "ChatGPT for copy · Claude for strategy",
      "Claude Design for graphics · Hydrogen (Gemini) interactive",
      "Sustainable growth over months — zero generic AI slop",
    ],
  },
];

const CHAPTER_DURATION_MS = 5200;

export function StudioReelSection() {
  const { openProofById, setCursorHoverLabel } = useKaro();
  const [isPlayingModal, setIsPlayingModal] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [chapterIdx, setChapterIdx] = useState(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const iconWrapRef = useRef<HTMLDivElement>(null);
  const circlePathRef = useRef<SVGPathElement>(null);
  const triPathRef = useRef<SVGPathElement>(null);
  const hoverTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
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

    return () => ctx.revert();
  }, [isPlayingModal]);

  useEffect(() => {
    if (!isPlayingModal || isPaused) return;
    const id = window.setInterval(() => {
      setChapterIdx((prev) => (prev + 1) % REEL_CHAPTERS.length);
    }, CHAPTER_DURATION_MS);
    return () => window.clearInterval(id);
  }, [isPlayingModal, isPaused]);

  const active = REEL_CHAPTERS[chapterIdx];

  const handleOpenReel = () => {
    setChapterIdx(0);
    setIsPaused(false);
    setIsPlayingModal(true);
    setCursorHoverLabel(null);
  };

  return (
    <section
      aria-label="Behind the Work Interactive Case Reel"
      className="relative z-10 w-full my-[4svh] landscape:my-[7svh] px-(--grid-margin)"
    >
      <div
        ref={stageRef}
        className="relative w-full landscape:w-12/16 landscape:mx-auto aspect-[16/10] sm:aspect-video max-h-[82svh] overflow-hidden bg-black border border-black"
      >
        {!isPlayingModal ? (
          /* ==================== POSTER STATE (Exact karocrafts BD3kpPFe.js SVG + GSAP) ==================== */
          <div
            role="button"
            tabIndex={0}
            aria-label="Play Behind the Work Case Reel"
            onClick={handleOpenReel}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleOpenReel();
              }
            }}
            onMouseEnter={() => {
              setCursorHoverLabel("PLAY REEL");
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
              src="/images/studio-reel-poster.jpg"
              alt="Creative marketing studio desk with minimalist cobalt artwork and studio lighting"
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

            {/* Minimal Camcorder REC / Chapter Bar */}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-center justify-between text-[11px] sm:text-details font-bold uppercase tracking-tight text-white/90 z-10">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#0012FF] animate-pulse" />
                <span>CASE REEL · 04 CHAPTERS</span>
              </span>
              <span className="hidden sm:inline">[ CLICK TO PLAY ]</span>
            </div>
          </div>
        ) : (
          /* ==================== ACTIVE INTERACTIVE REEL PLAYER ==================== */
          <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-8 landscape:p-10 text-white overflow-hidden">
            <img
              src="/images/studio-reel-poster.jpg"
              alt=""
              className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-20 scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
              style={{
                background: `radial-gradient(circle at 85% 20%, ${active.bgAccent}55, transparent 58%), linear-gradient(135deg, rgba(0,0,0,0.92), rgba(0,0,0,0.78))`,
              }}
            />

            <div className="relative z-10 space-y-3">
              <div className="grid grid-cols-4 gap-2">
                {REEL_CHAPTERS.map((chap, idx) => (
                  <button
                    key={chap.index}
                    type="button"
                    aria-label={`Jump to chapter ${chap.index}: ${chap.headline}`}
                    onClick={() => setChapterIdx(idx)}
                    className="group/bar py-1 text-left cursor-pointer"
                  >
                    <div className="h-1 w-full bg-white/25 overflow-hidden">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: idx <= chapterIdx ? "100%" : "0%",
                          backgroundColor:
                            idx === chapterIdx ? "#0012FF" : "#FFFFFF",
                        }}
                      />
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between text-details font-bold uppercase tracking-tight">
                <span className="inline-flex items-center gap-2 bg-[#0012FF] text-white px-2.5 py-1">
                  <span>{active.index}</span>
                  <span>·</span>
                  <span>{active.pillar}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsPlayingModal(false)}
                  className="inline-flex items-center gap-1.5 border border-white/40 hover:border-white hover:bg-white hover:text-black rounded-full px-3 py-1 transition-colors"
                >
                  <span>CLOSE REEL</span>
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="relative z-10 grid grid-cols-1 landscape:grid-cols-12 gap-6 items-end my-auto py-4">
              <div className="landscape:col-span-7 space-y-3">
                <h3 className="text-[7vw] sm:text-[4.6vw] landscape:text-[3.4vw] font-bold leading-[0.9] tracking-[-0.045em] uppercase">
                  {active.headline}
                </h3>
                <p className="text-small-p leading-[1.3] tracking-tight text-white/85 max-w-[44ch]">
                  {active.subline}
                </p>
              </div>

              <div className="landscape:col-span-5 border border-white/20 bg-black/50 backdrop-blur-sm p-4 sm:p-5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-tight text-[#7D95FF]">
                  [ KEY BEATS ]
                </p>
                <ul className="space-y-1.5 text-details leading-snug tracking-tight text-white/90">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#0012FF] font-bold">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/20">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Resume reel" : "Pause reel"}
                  className="inline-flex items-center gap-1.5 border border-white/40 hover:border-white rounded-full px-3 py-1.5 text-details font-bold uppercase tracking-tight"
                >
                  {isPaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                  <span>{isPaused ? "PLAY" : "PAUSE"}</span>
                </button>
                <button
                  type="button"
                  aria-label="Previous chapter"
                  onClick={() =>
                    setChapterIdx(
                      (prev) =>
                        (prev - 1 + REEL_CHAPTERS.length) % REEL_CHAPTERS.length
                    )
                  }
                  className="p-1.5 border border-white/30 hover:border-white rounded-full"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next chapter"
                  onClick={() =>
                    setChapterIdx((prev) => (prev + 1) % REEL_CHAPTERS.length)
                  }
                  className="p-1.5 border border-white/30 hover:border-white rounded-full"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {active.proofId && (
                <button
                  type="button"
                  onClick={() => openProofById(active.proofId!)}
                  className="inline-flex items-center gap-1.5 bg-[#0012FF] hover:bg-white hover:text-black text-white rounded-full px-4 py-1.5 text-details font-bold uppercase tracking-tight transition-colors"
                >
                  <span>OPEN {active.proofLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

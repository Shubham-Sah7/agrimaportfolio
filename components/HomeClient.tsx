"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { PillButton } from "./PillButton";
import { ProofCard } from "./ProofCard";
import { DiariesWindowSection } from "./DiariesWindowSection";
import TestimonialMarquee from "@/components/ui/marquee-01";
import { useKaro } from "./KaroContext";
import {
  AgrimaMarkSvg,
  BrutArrowSvg,
  KaroToggleSwitchSvg,
  StarburstSvg,
} from "@/lib/karo-svgs";
import {
  AI_STACK,
  PORTFOLIO_COPY,
  PROOF_OF_WORK,
  SERVICE_PILLARS,
} from "@/lib/agrima-data";
import {
  CAT_REACTIONS,
  playCatChirp,
  triggerCatBounce,
} from "@/lib/cat-reactions";

export function HomeClient() {
  const {
    isAppLoaded,
    isTasteMode,
    toggleTasteMode,
    openProofById,
    // openTalkDrawer,
    setCursorHoverLabel,
  } = useKaro();

  const rootRef = useRef<HTMLDivElement>(null);
  const heroRevealedRef = useRef(false);

  // Hero elements (exact BkpL1n60.js choreography)
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroYearsRef = useRef<HTMLSpanElement>(null);
  const heroEstRef = useRef<HTMLDivElement>(null);
  const heroLeadRef = useRef<HTMLParagraphElement>(null);
  const heroBodyRef = useRef<HTMLParagraphElement>(null);
  const heroBracketsWrapRef = useRef<HTMLSpanElement>(null);
  const heroBracketLeftRef = useRef<HTMLSpanElement>(null);
  const heroBracketLineRef = useRef<HTMLSpanElement>(null);
  const heroBracketRightRef = useRef<HTMLSpanElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);

  // Scroll sections (exact BPiGB4jS.js + C8hoLrd5.js choreography)
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const manifestoLeadRef = useRef<HTMLParagraphElement>(null);
  const bioHeadlineRef = useRef<HTMLHeadingElement>(null);
  const markLeftRef = useRef<HTMLDivElement>(null);
  const markRightRef = useRef<HTMLDivElement>(null);
  const catBtnRefs = useRef<(HTMLButtonElement | null)[]>([null, null, null]);
  const catTimersRef = useRef<Record<number, number>>({});
  const catAudioCtxRef = useRef<AudioContext | null>(null);
  const [catBubbles, setCatBubbles] = useState<Record<number, string>>({});
  const [catCount, setCatCount] = useState(0);

  const featuredProof = PROOF_OF_WORK.slice(0, 4);

  const handleCatClick = (idx: 0 | 1 | 2) => {
    const nextCount = catCount + 1;
    setCatCount(nextCount);

    const msg =
      nextCount % 5 === 0
        ? `×${nextCount} HAPPY!`
        : CAT_REACTIONS[(nextCount + idx) % CAT_REACTIONS.length];

    setCatBubbles((prev) => ({ ...prev, [idx]: msg }));
    if (catTimersRef.current[idx]) {
      window.clearTimeout(catTimersRef.current[idx]);
    }
    catTimersRef.current[idx] = window.setTimeout(() => {
      setCatBubbles((prev) => {
        const next = { ...prev };
        delete next[idx];
        return next;
      });
    }, 1150);

    playCatChirp(catAudioCtxRef, idx);

    const tilt =
      idx === 0 ? -16 : idx === 2 ? 16 : nextCount % 2 === 0 ? -12 : 12;
    triggerCatBounce(catBtnRefs.current[idx], nextCount, { tiltDeg: tilt });

    // Center cat boop triggers a sympathetic mini ear-perk on both flanking blue cats
    if (idx === 1) {
      [0, 2].forEach((sideIdx) => {
        const sideEl = catBtnRefs.current[sideIdx];
        if (!sideEl) return;
        gsap.killTweensOf(sideEl);
        gsap
          .timeline({ delay: 0.05 })
          .to(sideEl, {
            y: -10,
            rotation: sideIdx === 0 ? -12 : 12,
            scale: 1.1,
            duration: 0.16,
            ease: "power2.out",
          })
          .to(sideEl, {
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 0.5,
            ease: "elastic.out(1.1, 0.5)",
          });
      });
    }
  };

  useEffect(() => {
    const timers = catTimersRef.current;
    return () => {
      Object.values(timers).forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // 1. Hero Entrance gated on Preloader completion (exact BkpL1n60.js appLoaded watch)
  useEffect(() => {
    if (!isAppLoaded || heroRevealedRef.current) return;
    heroRevealedRef.current = true;

    gsap.registerPlugin(SplitText);
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      if (heroTitleRef.current) {
        const lineSplit = new SplitText(heroTitleRef.current, {
          type: "lines",
          linesClass: "split-clip-overflow",
        });
        splits.push(lineSplit);
        const titleTl = gsap.timeline({ paused: true }).addLabel("start");

        lineSplit.lines.forEach((line, lineIdx) => {
          const charSplit = new SplitText(line, { type: "chars" });
          splits.push(charSplit);
          titleTl.from(
            charSplit.chars,
            {
              yPercent: 55,
              scaleY: 0.5,
              transformOrigin: "bottom",
              duration: 1,
              stagger: 0.08,
              ease: "expo.out",
            },
            `start+=${lineIdx * 0.35}`
          );
        });
        titleTl.addLabel("end");
        titleTl.tweenTo("end", { duration: 2.6, ease: "power1.out" });
      }

      // Secondary hero copy + brackets + est badges (BkpL1n60.js tl2)
      const secondaryEls = [heroLeadRef.current, heroBodyRef.current].filter(
        Boolean
      ) as HTMLElement[];
      const textLinesSplit = secondaryEls.length
        ? new SplitText(secondaryEls, { type: "lines" })
        : null;
      if (textLinesSplit) splits.push(textLinesSplit);

      if (heroBracketsWrapRef.current) {
        gsap.set(heroBracketsWrapRef.current, {
          "--ref-size": `${Math.max(heroBracketsWrapRef.current.clientWidth / 2, 120)}px`,
        });
      }

      const heroMetaTl = gsap.timeline({
        defaults: { ease: "expo.inOut", duration: 1.35 },
      });

      if (textLinesSplit) {
        heroMetaTl.fromTo(
          textLinesSplit.lines,
          { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" },
          {
            yPercent: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "expo.out",
            stagger: 0.08,
            duration: 1,
          },
          0.18
        );
      }

      if (heroBracketsWrapRef.current) {
        heroMetaTl.from(
          heroBracketsWrapRef.current,
          { "--x-translate": 1 },
          "<"
        );
      }

      if (heroBracketLeftRef.current) {
        heroMetaTl.fromTo(
          heroBracketLeftRef.current,
          { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" },
          { yPercent: 0, clipPath: "inset(0% 0% 0% 0%)" },
          "<+=0.25"
        );
      }

      if (heroBracketRightRef.current) {
        heroMetaTl.fromTo(
          heroBracketRightRef.current,
          { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" },
          { yPercent: 0, clipPath: "inset(0% 0% 0% 0%)" },
          "<+=0.1"
        );
      }

      if (heroEstRef.current) {
        heroMetaTl.fromTo(
          heroEstRef.current,
          { yPercent: -100, clipPath: "inset(100% 0% 0% 0%)" },
          {
            yPercent: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "expo.out",
            duration: 1,
          },
          0.2
        );
      }

      if (heroYearsRef.current) {
        heroMetaTl.fromTo(
          heroYearsRef.current,
          { yPercent: -100, clipPath: "inset(100% 0% 0% 0%)" },
          {
            yPercent: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "expo.out",
            duration: 1,
          },
          0.38
        );
      }

      if (heroBracketLineRef.current) {
        heroMetaTl.from(
          heroBracketLineRef.current,
          { scaleX: 0, transformOrigin: "left", duration: 1.2 },
          0.2
        );
      }
    }, rootRef);

    return () => {
      ctx.revert();
      for (let i = splits.length - 1; i >= 0; i--) {
        splits[i].revert();
      }
    };
  }, [isAppLoaded]);

  // 2. ScrollTriggers, Marquee Ticker & Karocrafts Section Choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      // Hero portrait scroll depth (subtle scale from bottom so beanbag stays flush on scroll)
      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1 },
          {
            scale: 1.035,
            transformOrigin: "bottom center",
            ease: "none",
            scrollTrigger: {
              trigger: ".home-hero-section",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      // Full-width ribbon marquee
      if (marqueeTrackRef.current) {
        gsap.to(marqueeTrackRef.current, {
          xPercent: -50,
          duration: 24,
          repeat: -1,
          ease: "none",
        });
      }

      // Exact karocrafts BPiGB4jS.js ScrollTrigger Bracket Headers
      const bracketHeaders = gsap.utils.toArray<HTMLElement>(
        ".karo-bracket-header"
      );
      bracketHeaders.forEach((el) => {
        const label = el.querySelector<HTMLElement>(".karo-bracket-label");
        gsap.set(el, {
          "--ref-size": `${Math.max(el.clientWidth / 2, 120)}px`,
        });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "bottom top",
            toggleActions: "play none none reset",
          },
          defaults: { ease: "expo.inOut", duration: 1 },
        });
        tl.from(el, { "--x-translate": 1, duration: 1 });
        if (label) {
          tl.fromTo(
            label,
            { yPercent: 100, clipPath: "inset(0% 0% 100% 0%)" },
            { yPercent: 0, clipPath: "inset(0% 0% 0% 0%)" },
            "<+=0.1"
          );
        }
      });

      // Exact C8hoLrd5.js SplitText clipPath line reveals (Manifesto & Bio Headline)
      [manifestoLeadRef.current, bioHeadlineRef.current].forEach((el) => {
        if (!el) return;
        const split = new SplitText(el, { type: "lines" });
        splits.push(split);
        gsap.fromTo(
          split.lines,
          { yPercent: 100, clipPath: "inset(-10% 0% 110% 0%)" },
          {
            yPercent: 0,
            clipPath: "inset(-10% 0% 0% 0%)",
            ease: "expo.out",
            stagger: 0.1,
            duration: 1,
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // Exact C8hoLrd5.js 3-Emblem Spread (1s expo.inOut toggle burst)
      if (markLeftRef.current && markRightRef.current) {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".home-about-smileys",
              start: "top bottom-=8%",
              end: "bottom top",
              toggleActions: "play none none reset",
            },
            defaults: { duration: 1, ease: "expo.inOut" },
          })
          .to(markLeftRef.current, { xPercent: -155 })
          .to(markRightRef.current, { xPercent: 155 }, "<");
      }

      // Service pillar rows crisp upward wipe reveal
      const pillarRows = gsap.utils.toArray<HTMLElement>(".karo-pillar-row");
      pillarRows.forEach((row) => {
        gsap.from(row, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: {
            trigger: row,
            start: "top 90%",
            once: true,
          },
        });
      });

      // Staggered AI stack cards entrance
      const stackCards = gsap.utils.toArray<HTMLElement>(".karo-stack-card");
      if (stackCards.length > 0) {
        gsap.from(stackCards, {
          y: 30,
          opacity: 0,
          stagger: 0.09,
          duration: 0.85,
          ease: "expo.out",
          scrollTrigger: {
            trigger: ".karo-stack-grid",
            start: "top 88%",
            once: true,
          },
        });
      }
    }, rootRef);

    return () => {
      ctx.revert();
      for (let i = splits.length - 1; i >= 0; i--) {
        splits[i].revert();
      }
    };
  }, []);

  return (
    <div ref={rootRef} className="relative w-full overflow-x-clip bg-white">
      {/* Global TASTE MODE bottom-right floating toggle (desktop) */}
      <button
        type="button"
        onClick={toggleTasteMode}
        className="fixed bottom-[1.96svh] right-[20px] z-90 hidden lg:flex items-center gap-[0.45em] text-white mix-blend-difference text-[16px] font-bold tracking-[-0.09em] uppercase select-none"
        aria-pressed={isTasteMode}
      >
        <KaroToggleSwitchSvg active={isTasteMode} />
        <span>TASTE MODE</span>
      </button>

      {/* ==================== SECTION 1: HERO (Exact Studio KARO Proportions) ==================== */}
      <section className="home-hero-section relative min-h-dvh flex flex-col lg:flex-row justify-between overflow-visible">
        {/* Left Column */}
        <div className="relative z-10 w-full lg:w-1/2 px-(--grid-margin) pt-[78px] sm:pt-[92px] lg:pt-[9svh] pb-6 lg:pb-[3.5svh] flex flex-col justify-between">
          <div className="lg:my-auto lg:py-[2svh]">
            {/* Mobile top-right est tag */}
            <div className="flex justify-end lg:hidden mb-2">
              <span className="text-details tracking-tight uppercase">
                ( AGRIMA · 3+ YRS )
              </span>
            </div>

            {/* Giant 2-line Stacked Hero Headline + tucked (3+ YRS) */}
            <div className="relative inline-block">
              <h1
                ref={heroTitleRef}
                className="text-[14.2vw] sm:text-[13vw] lg:text-[11.2svw] font-bold leading-[0.82] lg:leading-[0.78] tracking-[-0.04em] lg:tracking-normal text-black select-none"
              >
                A <span className="text-[#0012FF]">Tasteful</span>
                <br />
                {PORTFOLIO_COPY.heroHeadlineLine2}
              </h1>
              <span
                ref={heroYearsRef}
                className="hidden lg:block absolute right-0 -top-[2.4svh] text-details tracking-tight uppercase whitespace-nowrap"
              >
                ( 3+ YRS )
              </span>
            </div>

            <div
              ref={heroEstRef}
              className="hidden lg:block mt-[1.6svh] ml-[0.8svw]"
            >
              <span className="text-details tracking-tight uppercase text-black/75">
                ( AGRIMA DWIVEDI )
              </span>
            </div>

            {/* Copy + MY WORK Pill Stacked Cleanly Below */}
            <div className="mt-6 sm:mt-8 lg:mt-[5.2svh] flex flex-col items-start gap-5 lg:gap-[3.2svh]">
              <div className="max-w-full sm:max-w-[440px] lg:max-w-[31svw]">
                <p
                  ref={heroLeadRef}
                  className="text-big-p font-bold leading-[1.06] lg:leading-[1.02] tracking-normal uppercase"
                >
                  {PORTFOLIO_COPY.heroLeadBold}
                </p>
                <p
                  ref={heroBodyRef}
                  className="mt-[1.1em] text-xsmall-p leading-[1.3] lg:leading-[1.25] tracking-tight uppercase text-black/75"
                >
                  {PORTFOLIO_COPY.heroBody}
                </p>
              </div>

              <div className="shrink-0">
                <PillButton href="#services" className="text-cta-xl">
                  <span>{PORTFOLIO_COPY.heroCta}</span>
                  <BrutArrowSvg className="w-[0.75em] h-[0.75em]" />
                </PillButton>
              </div>
            </div>
          </div>

          {/* Bottom Bracketed Tagline (Desktop) */}
          <div className="hidden lg:flex items-center mt-[3svh] text-small-p tracking-tight">
            <span
              ref={heroBracketsWrapRef}
              className="with-brackets inline-flex items-center"
            >
              <span ref={heroBracketLeftRef} className="inline-block">
                {PORTFOLIO_COPY.heroBracketLeft}
              </span>
              <span
                ref={heroBracketLineRef}
                className="inline-block w-[4.2em] border-b border-black mx-[0.65em] translate-y-[0.05em]"
              />
              <span ref={heroBracketRightRef} className="inline-block">
                {PORTFOLIO_COPY.heroBracketRight}
              </span>
            </span>
          </div>
        </div>

        {/* Right Column: Agrima Studio Portrait */}
        <div className="relative w-full lg:w-1/2 flex items-end justify-center lg:justify-end pt-4 sm:pt-6 lg:pt-[8.5svh] lg:pr-(--grid-margin) pointer-events-none overflow-hidden">
          <div className="w-full flex justify-center lg:justify-end items-end">
            <img
              ref={heroImgRef}
              src="/images/agrima-hero-portrait.jpg"
              alt="Agrima Dwivedi working on Growth, Marketing, and Strategy"
              className="w-[84%] max-w-[360px] sm:max-w-[440px] lg:w-auto lg:max-w-[680px] lg:max-h-[85dvh] h-auto object-contain object-bottom brightness-[1.03] contrast-[1.03] mix-blend-multiply will-change-transform"
            />
          </div>
        </div>
      </section>

      {/* ==================== FULL-WIDTH MARQUEE DIVIDER ==================== */}
      <div className="relative z-10 w-full bg-[#E8E8E8] text-[#2C2C2C] py-[0.38em] overflow-hidden border-y border-[#E8E8E8]">
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center text-details tracking-tight uppercase whitespace-nowrap"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              <span className="px-[2.4em]">
                [ GROWTH &amp; POSITIONING &nbsp;·&nbsp; BRAND STORYTELLING ]
              </span>
              <StarburstSvg className="w-[20px] h-[20px] lg:w-[30px] lg:h-[30px] shrink-0" />
              <span className="px-[2.4em]">
                [ SEO &amp; GEO &nbsp;·&nbsp; LAUNCH FILMS &nbsp;·&nbsp; EVENTS &amp; SWAG ]
              </span>
              <span className="text-[1.4em] leading-none px-[0.4em]">☆</span>
              <span className="px-[2.4em]">
                [ 9.78M SEARCH IMPRESSIONS &nbsp;·&nbsp; 180K B2B LINKEDIN ]
              </span>
              <StarburstSvg className="w-[20px] h-[20px] lg:w-[30px] lg:h-[30px] shrink-0" />
              <span className="px-[2.4em]">
                [ SUSTAINABLE DEMAND OVER FLASHY NOISE ]
              </span>
              <span className="text-[1.4em] leading-none px-[0.4em]">☆</span>
            </div>
          ))}
        </div>
      </div>

      {/* ==================== SECTION 2: SERVICES (01 / 02 / 03 + Visual Proof Anchors) ==================== */}
      <section
        id="services"
        className="relative z-10 px-(--grid-margin) py-14 sm:py-20 lg:py-[14svh]"
      >
        <div className="mx-auto w-full sm:w-[440px] lg:w-[36svw] mb-8 lg:mb-[8svh] text-[11px] sm:text-small-p tracking-tight uppercase">
          <h2 className="with-block-pseudo with-brackets karo-bracket-header">
            <span className="karo-bracket-label inline-block overflow-hidden">
              SERVICES · HOW I HELP BRANDS GROW
            </span>
          </h2>
        </div>

        <div className="divide-y divide-black/15 border-y border-black/15">
          {SERVICE_PILLARS.map((pillar) => (
            <div
              key={pillar.slug}
              className="karo-pillar-row py-10 sm:py-14 lg:py-[9svh] grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center"
            >
              {/* Col 1-5: Pillar Title & Concise Capability Tags */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-details font-bold tracking-tight uppercase text-[#0012FF]">
                  ( PILLAR {pillar.number} )
                </p>
                <h3 className="text-title-xl font-bold leading-[0.86] tracking-normal uppercase">
                  {pillar.title}
                </h3>
                <p className="text-big-p font-bold leading-[1.08] tracking-tight max-w-[26ch]">
                  {pillar.headline}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {pillar.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="border border-black/20 bg-white/90 rounded-[50px] px-3 py-1 text-[11px] lg:text-details tracking-tight uppercase"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Col 6-8: Short Outcome Line + Proof Triggers */}
              <div className="lg:col-span-3 space-y-5">
                <p className="text-small-p leading-[1.35] tracking-tight text-black/80 max-w-[26ch]">
                  {pillar.summary}
                </p>

                <div className="flex flex-wrap gap-2">
                  {pillar.proofIds.map((pid) => {
                    const proofItem = PROOF_OF_WORK.find((p) => p.id === pid);
                    if (!proofItem) return null;
                    return (
                      <PillButton
                        key={pid}
                        onClick={() => openProofById(pid)}
                        className="text-details"
                      >
                        <span>{proofItem.title}</span>
                        <BrutArrowSvg className="w-[10px] h-[10px]" />
                      </PillButton>
                    );
                  })}
                </div>
              </div>

              {/* Col 9-12: Clickable Visual Proof Snapshot + Reviewer Face */}
              <div className="lg:col-span-4">
                <button
                  type="button"
                  onClick={() => openProofById(pillar.proofIds[0])}
                  onMouseEnter={() => setCursorHoverLabel("OPEN PROOF")}
                  onMouseLeave={() => setCursorHoverLabel(null)}
                  className="group w-full text-left border border-black/15 hover:border-black bg-white p-3 transition-colors duration-300"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-black/10 bg-[#FAFAFA]">
                    <img
                      src={pillar.previewSrc}
                      alt={pillar.title}
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                        pillar.previewFit === "contain"
                          ? "object-contain p-1.5 bg-white"
                          : "object-cover"
                      }`}
                    />
                    <span className="absolute top-2 left-2 bg-[#0012FF] text-white text-[10px] font-bold uppercase tracking-tight px-2 py-0.5">
                      {pillar.previewMetric}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {pillar.testimonial.avatarSrc && (
                        <img
                          src={pillar.testimonial.avatarSrc}
                          alt={pillar.testimonial.name}
                          className="w-8 h-8 rounded-full object-cover object-top border border-black/15 shrink-0"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-[12px] font-bold uppercase tracking-tight truncate">
                          {pillar.testimonial.name}
                        </p>
                        <p className="text-[11px] text-black/60 truncate">
                          {pillar.testimonial.reachBadge.replace("\n", " · ")}
                        </p>
                      </div>
                    </div>
                    <BrutArrowSvg className="w-[12px] h-[12px] text-black group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </div>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== SECTION 3: PROOF OF WORK GRID PREVIEW ==================== */}
      <section className="relative z-10 px-(--grid-margin) py-14 sm:py-20 lg:py-[14svh]">
        <div className="mx-auto w-full sm:w-[440px] lg:w-[36svw] mb-8 lg:mb-[6svh] text-[11px] sm:text-small-p tracking-tight uppercase">
          <h2 className="with-block-pseudo with-brackets karo-bracket-header">
            <span className="karo-bracket-label inline-block overflow-hidden">
              PROOF OF WORK · SELECTED PROJECTS
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-[24px]">
          {featuredProof.map((item) => (
            <ProofCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-8 lg:mt-[6svh] flex justify-center">
          <PillButton href="/work" className="text-cta-xl">
            VIEW ALL WORK
          </PillButton>
        </div>
      </section>

      {/* ==================== SECTION 4: AGRIMA.DIARIES.JPG MACOS PREVIEW WINDOW ==================== */}
      <DiariesWindowSection />

      {/* ==================== SECTION 5: WORK OF A LIFETIME (Compact Editorial Pause) ==================== */}
      <section
        id="about"
        className="relative z-10 px-(--grid-margin) pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-[7svh] lg:pb-[6svh] flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-12"
      >
        <div className="w-full lg:w-5/16 flex items-center gap-4">
          <h2 className="text-xxxl font-bold leading-[0.8] tracking-normal">
            {PORTFOLIO_COPY.philosophy.eyebrow}
          </h2>
          <StarburstSvg className="hidden sm:block w-9 h-9 text-[#0012FF] shrink-0" />
        </div>

        <div className="w-full lg:w-8/16 text-left items-start lg:text-right flex flex-col lg:items-end">
          <p
            ref={manifestoLeadRef}
            className="text-xxl font-bold leading-[0.94] lg:leading-[0.92] tracking-normal max-w-[20ch]"
          >
            {PORTFOLIO_COPY.philosophy.lead}
          </p>
          <p className="mt-[1.4em] lg:mt-[1.6em] text-[14px] sm:text-big-p lg:text-small-p leading-[1.2] tracking-tight text-[#0012FF] font-bold uppercase">
            {PORTFOLIO_COPY.philosophy.closing}
          </p>
        </div>
      </section>

      {/* ==================== SECTION 6: TESTIMONIALS MACOS MARQUEE WINDOW ==================== */}
      <section
        id="testimonials"
        className="relative z-10 px-(--grid-margin) pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-[4svh] lg:pb-[10svh]"
      >
        <div className="mx-auto w-full sm:w-[440px] lg:w-[36svw] mb-6 lg:mb-[4.5svh] text-[11px] sm:text-small-p tracking-tight uppercase">
          <h2 className="with-block-pseudo with-brackets karo-bracket-header">
            <span className="karo-bracket-label inline-block overflow-hidden">
              TESTIMONIALS · VERIFIED VOICES
            </span>
          </h2>
        </div>

        <div className="mx-auto w-full max-w-[1280px] border border-black bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">
          {/* Classic macOS Window Title Bar */}
          <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 border-b border-black bg-[#F4F4F4] text-details tracking-tight uppercase">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full border border-black bg-white inline-block" />
              <span className="w-3 h-3 rounded-full border border-black bg-[#0012FF] inline-block" />
              <span className="w-3 h-3 rounded-full border border-black bg-black inline-block" />
            </div>
            <span className="font-bold">Testimonials.marquee</span>
            <span className="hidden sm:inline">( HOVER TO PAUSE )</span>
          </div>

          <div className="py-5 sm:py-7 lg:py-9 bg-white">
            <TestimonialMarquee />
          </div>
        </div>
      </section>

      {/* ==================== SECTION 8: MY MARKETING BRAIN + AI. IN THAT ORDER. ==================== */}
      <section className="relative z-10 px-(--grid-margin) py-14 sm:py-20 lg:py-[15svh] bg-white">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 lg:gap-8 mb-8 lg:mb-[6.5svh]">
          <div className="lg:w-7/16">
            <p className="text-details tracking-tight uppercase text-[#0012FF] font-bold mb-3">
              [ PROCESS &amp; STACK ]
            </p>
            <h2 className="text-title-xxl font-bold leading-[0.84] tracking-normal">
              {PORTFOLIO_COPY.aiStackIntro.headline}
            </h2>
          </div>

          <div className="lg:w-6/16 text-small-p leading-[1.4] tracking-tight text-black/80 max-w-[36ch]">
            {PORTFOLIO_COPY.aiStackIntro.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>

        {/* 4 Tactile Stack Cards (Spacious Graphic Rhythm) */}
        <div className="karo-stack-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-[24px]">
          {AI_STACK.map((tool) => (
            <div
              key={tool.index}
              onMouseEnter={() => setCursorHoverLabel(tool.tag)}
              onMouseLeave={() => setCursorHoverLabel(null)}
              className="karo-stack-card group border border-black p-5 sm:p-7 flex flex-col justify-between min-h-[168px] sm:min-h-[210px] bg-white hover:bg-[#0012FF] hover:text-white transition-colors duration-300"
            >
              <div className="flex items-center justify-between text-details font-bold tracking-tight uppercase">
                <span>[ {tool.index} ]</span>
                <span className="opacity-70">{tool.tag}</span>
              </div>

              <div className="my-5">
                <h3 className="text-title-l font-bold leading-[0.9] tracking-normal">
                  {tool.tool}
                </h3>
              </div>

              <p className="text-details leading-[1.35] tracking-tight opacity-85">
                {tool.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== SECTION 9: INTERACTIVE CATS SPREAD (Surrounding text commented out) ==================== */}
      <section className="home-about-section relative z-10 bg-white border-t border-black/10">
        <div className="mx-auto w-full lg:w-10/16 px-(--grid-margin) py-12 sm:py-16 lg:py-[9svh] text-center flex flex-col items-center uppercase">
          {/* Commented out top bio heading per request — keeping the interactive cats:
          <p className="text-details font-bold tracking-tight text-[#0012FF] mb-4">
            HI, I&apos;M AGRIMA
          </p>
          <h2
            ref={bioHeadlineRef}
            className="text-xl lg:text-title-xl font-bold leading-[0.92] tracking-tight max-w-[24ch]"
          >
            {PORTFOLIO_COPY.philosophy.bioHeadline}
          </h2>
          */}

          {/* 3 Spreading Interactive Cat Emblems (C8hoLrd5.js burst + click reactions) */}
          <div className="home-about-smileys relative my-2 lg:my-[1svh] flex items-center justify-center h-[96px] sm:h-[118px] lg:h-[7.5svw] w-full">
            <div ref={markLeftRef} className="absolute will-change-transform z-20">
              <div className="relative flex items-center justify-center">
                {catBubbles[0] && (
                  <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 bg-[#0012FF] text-white text-[10px] font-bold uppercase tracking-tight px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-md">
                    {catBubbles[0]}
                  </span>
                )}
                <button
                  ref={(node) => {
                    catBtnRefs.current[0] = node;
                  }}
                  type="button"
                  aria-label="Pet left blue cat mascot"
                  onClick={() => handleCatClick(0)}
                  onMouseEnter={(e) => {
                    setCursorHoverLabel("BOOP");
                    gsap.to(e.currentTarget, { scale: 1.1, duration: 0.2, overwrite: "auto" });
                  }}
                  onMouseLeave={(e) => {
                    setCursorHoverLabel(null);
                    gsap.to(e.currentTarget, { scale: 1, duration: 0.25, overwrite: "auto" });
                  }}
                  className="p-1.5 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0012FF] origin-bottom"
                >
                  <AgrimaMarkSvg
                    color="#0012FF"
                    className="w-[42px] sm:w-[54px] lg:w-[3.6svw] h-auto"
                  />
                </button>
              </div>
            </div>

            <div className="relative z-10 bg-white px-2">
              {catBubbles[1] && (
                <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-bold uppercase tracking-tight px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-md z-30">
                  {catBubbles[1]}
                </span>
              )}
              <button
                ref={(node) => {
                  catBtnRefs.current[1] = node;
                }}
                type="button"
                aria-label="Pet Agrima cat mascot"
                onClick={() => handleCatClick(1)}
                onMouseEnter={(e) => {
                  setCursorHoverLabel("PET");
                  gsap.to(e.currentTarget, { scale: 1.08, duration: 0.2, overwrite: "auto" });
                }}
                onMouseLeave={(e) => {
                  setCursorHoverLabel(null);
                  gsap.to(e.currentTarget, { scale: 1, duration: 0.25, overwrite: "auto" });
                }}
                className="p-1 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0012FF] origin-bottom"
              >
                <img
                  src="/images/agrima-cat.jpg"
                  alt="Agrima Cat Mascot"
                  className="w-[68px] sm:w-[86px] lg:w-[5.6svw] h-auto object-contain mix-blend-multiply select-none"
                />
              </button>
            </div>

            <div ref={markRightRef} className="absolute will-change-transform z-20">
              <div className="relative flex items-center justify-center">
                {catBubbles[2] && (
                  <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 bg-[#0012FF] text-white text-[10px] font-bold uppercase tracking-tight px-2.5 py-0.5 rounded-full whitespace-nowrap shadow-md">
                    {catBubbles[2]}
                  </span>
                )}
                <button
                  ref={(node) => {
                    catBtnRefs.current[2] = node;
                  }}
                  type="button"
                  aria-label="Pet right blue cat mascot"
                  onClick={() => handleCatClick(2)}
                  onMouseEnter={(e) => {
                    setCursorHoverLabel("BOOP");
                    gsap.to(e.currentTarget, { scale: 1.1, duration: 0.2, overwrite: "auto" });
                  }}
                  onMouseLeave={(e) => {
                    setCursorHoverLabel(null);
                    gsap.to(e.currentTarget, { scale: 1, duration: 0.25, overwrite: "auto" });
                  }}
                  className="p-1.5 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0012FF] origin-bottom"
                >
                  <AgrimaMarkSvg
                    color="#0012FF"
                    className="w-[42px] sm:w-[54px] lg:w-[3.6svw] h-auto"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Commented out bottom bio lead, pills & links per request:
          <p className="text-small-p leading-[1.35] tracking-tight max-w-[44ch] text-black/85">
            <strong>{PORTFOLIO_COPY.philosophy.bioLead}</strong>
          </p>

          <div className="mt-[5svh] flex flex-wrap items-center justify-center gap-2.5">
            {PORTFOLIO_COPY.philosophy.whatILove.map((item) => (
              <span
                key={item.num}
                className="border border-black/20 rounded-full px-4 py-1.5 text-[11px] landscape:text-details font-bold tracking-tight bg-[#FAFAFA]"
              >
                <span className="text-[#0012FF] mr-1.5">{item.num}.</span>
                {item.text}
              </span>
            ))}
          </div>

          <div className="mt-[5svh] flex flex-wrap items-center justify-center gap-3 text-small-p landscape:text-details">
            <PillButton href={PORTFOLIO_COPY.contact.linkedin} external>
              LINKEDIN
            </PillButton>
            <PillButton href={PORTFOLIO_COPY.contact.twitter} external>
              TWITTER
            </PillButton>
            <PillButton href="/resume">RESUME</PillButton>
            <PillButton variant="solid-blue" onClick={openTalkDrawer}>
              TALK TO ME →
            </PillButton>
          </div>
          */}
        </div>
      </section>
    </div>
  );
}

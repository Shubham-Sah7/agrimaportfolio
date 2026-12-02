"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { PillButton } from "./PillButton";
import { ProofCard } from "./ProofCard";
import { DiariesWindowSection } from "./DiariesWindowSection";
import { StudioReelSection } from "./StudioReelSection";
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

export function HomeClient() {
  const {
    isAppLoaded,
    isTasteMode,
    toggleTasteMode,
    openProofById,
    openTalkDrawer,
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

  const featuredProof = PROOF_OF_WORK.slice(0, 4);

  // 1. Hero Entrance gated on Preloader completion (exact BkpL1n60.js appLoaded watch)
  useEffect(() => {
    if (!isAppLoaded || heroRevealedRef.current) return;
    heroRevealedRef.current = true;

    gsap.registerPlugin(SplitText);

    const ctx = gsap.context(() => {
      if (heroTitleRef.current) {
        const lineSplit = new SplitText(heroTitleRef.current, {
          type: "lines",
          linesClass: "split-clip-overflow",
        });
        const titleTl = gsap.timeline({ paused: true }).addLabel("start");

        lineSplit.lines.forEach((line, lineIdx) => {
          const charSplit = new SplitText(line, { type: "chars" });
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

    return () => ctx.revert();
  }, [isAppLoaded]);

  // 2. ScrollTriggers, Marquee Ticker & Karocrafts Section Choreography
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const ctx = gsap.context(() => {
      // Hero sculpture scroll drift (subtle upward parallax as Hero leaves)
      if (heroImgRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { yPercent: 0 },
          {
            yPercent: -6,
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
            start: "top bottom",
            end: "bottom bottom-=5%",
            toggleActions: "none play none reset",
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
              start: "top bottom-=5%",
              end: "bottom top",
              toggleActions: "none play none reset",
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

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="relative w-full overflow-x-clip bg-white">
      {/* Global TASTE MODE bottom-right floating toggle (desktop) */}
      <button
        type="button"
        onClick={toggleTasteMode}
        className="fixed bottom-[1.96svh] right-[20px] z-90 hidden landscape:flex items-center gap-[0.45em] text-white mix-blend-difference text-[16px] font-bold tracking-[-0.09em] uppercase select-none"
        aria-pressed={isTasteMode}
      >
        <KaroToggleSwitchSvg active={isTasteMode} />
        <span>TASTE MODE</span>
      </button>

      {/* ==================== SECTION 1: HERO (Exact Studio KARO Proportions) ==================== */}
      <section className="home-hero-section relative min-h-dvh flex flex-col landscape:flex-row justify-between overflow-visible">
        {/* Left Column */}
        <div className="relative z-10 w-full landscape:w-1/2 px-(--grid-margin) pt-[8.5svh] landscape:pt-[14.32svh] pb-[2svh] flex flex-col justify-between">
          <div>
            {/* Mobile top-right est tag */}
            <div className="flex justify-end landscape:hidden mb-1">
              <span className="text-details tracking-tight uppercase">
                ( AGRIMA · 3+ YRS )
              </span>
            </div>

            {/* Giant 2-line Stacked Hero Headline + tucked (3+ YRS) */}
            <div className="relative inline-block">
              <h1
                ref={heroTitleRef}
                className="text-[17.5svw] landscape:text-[11.2svw] font-bold leading-[0.78] tracking-normal text-black select-none"
              >
                {PORTFOLIO_COPY.heroHeadlineLine1}
                <br />
                {PORTFOLIO_COPY.heroHeadlineLine2}
              </h1>
              <span
                ref={heroYearsRef}
                className="hidden landscape:block absolute right-[-4.8svw] top-[1.2svw] text-details tracking-tight uppercase"
              >
                ( 3+ YRS )
              </span>
            </div>

            <div
              ref={heroEstRef}
              className="hidden landscape:block mt-[1.2svh] ml-[0.8svw]"
            >
              <span className="text-details tracking-tight uppercase">
                ( AGRIMA DWIVEDI )
              </span>
            </div>

            {/* Copy + MY WORK Pill */}
            <div className="mt-[2.8svh] landscape:mt-[4.2svh] flex flex-col landscape:flex-row landscape:items-end landscape:justify-between gap-5">
              <div className="max-w-[360px] landscape:max-w-[31svw]">
                <p
                  ref={heroLeadRef}
                  className="text-big-p font-bold leading-none tracking-normal uppercase"
                >
                  {PORTFOLIO_COPY.heroLeadBold}
                </p>
                <p
                  ref={heroBodyRef}
                  className="mt-[1.1em] text-xsmall-p leading-[1.15] tracking-tight uppercase"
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
          <div className="hidden landscape:flex items-center mt-[5.5svh] text-small-p tracking-tight">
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

        {/* Right Column: Surreal Liquid-Chrome Hero Sculpture */}
        <div className="relative w-full landscape:w-1/2 flex items-end justify-end pointer-events-none overflow-hidden">
          <div className="w-full flex justify-center landscape:justify-end items-end">
            <img
              ref={heroImgRef}
              src="/images/agrima-hero.jpg"
              alt="Sculptural liquid chrome Pegasus and megaphone artwork representing Agrima Dwivedi"
              className="w-[92%] landscape:w-[96%] max-w-[780px] h-auto object-contain mix-blend-multiply will-change-transform"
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
                [ YOU BUILT SOMETHING GREAT &nbsp;&nbsp;&nbsp; LET’S MAKE SURE
                PEOPLE KNOW ABOUT IT ]
              </span>
              <StarburstSvg className="w-[24px] h-[24px] landscape:w-[30px] landscape:h-[30px] shrink-0" />
              <span className="px-[2.4em]">
                [ DISCOVERED &nbsp;·&nbsp; REMEMBERED &nbsp;·&nbsp; LOVED ]
              </span>
              <span className="text-[1.4em] leading-none px-[0.4em]">☆</span>
              <span className="px-[2.4em]">
                [ MY MARKETING BRAIN &nbsp;&nbsp;&nbsp; + AI. IN THAT ORDER. ]
              </span>
              <StarburstSvg className="w-[24px] h-[24px] landscape:w-[30px] landscape:h-[30px] shrink-0" />
              <span className="px-[2.4em]">
                [ SUSTAINABLE GROWTH OVER MONTHS &nbsp;·&nbsp; NO SLOP ]
              </span>
              <span className="text-[1.4em] leading-none px-[0.4em]">☆</span>
            </div>
          ))}
        </div>
      </div>

      {/* ==================== SECTION 2: SERVICES (01 / 02 / 03 + Paired Testimonials) ==================== */}
      <section
        id="services"
        className="relative z-10 px-(--grid-margin) py-[8svh] landscape:py-[11svh]"
      >
        <div className="mx-auto w-full landscape:w-[36svw] mb-[6svh] text-small-p tracking-tight uppercase">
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
              className="karo-pillar-row py-[5.5svh] landscape:py-[7svh] grid grid-cols-1 landscape:grid-cols-12 gap-8 items-start"
            >
              {/* Col 1-5: Pillar Title & Capabilities */}
              <div className="landscape:col-span-5 space-y-4">
                <p className="text-details font-bold tracking-tight uppercase text-[#0012FF]">
                  ( PILLAR {pillar.number} )
                </p>
                <h3 className="text-title-xl font-bold leading-[0.86] tracking-normal uppercase">
                  {pillar.title}
                </h3>
                <p className="text-big-p font-bold leading-[1.05] tracking-tight">
                  {pillar.headline}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {pillar.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="border border-black/25 bg-white/90 rounded-[50px] px-3 py-1 text-details tracking-tight uppercase"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </div>

              {/* Col 6-9: Value Prop + Proof of Work CTA */}
              <div className="landscape:col-span-4 space-y-5 bg-white/85 backdrop-blur-[2px] p-1">
                <p className="text-small-p leading-[1.3] tracking-tight text-black/90">
                  {pillar.summary}
                </p>

                <div className="pt-2">
                  <p className="text-details tracking-tight uppercase text-black/60 mb-2">
                    SEE PROOF OF WORK:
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
              </div>

              {/* Col 10-12: Paired Client Endorsement */}
              <div className="landscape:col-span-3 border border-[#E8E8E8] bg-white/95 p-4 space-y-2 relative">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-details font-bold uppercase text-[#0012FF] tracking-tight">
                    [ CLIENT NOTE ]
                  </span>
                  <span className="bg-[#0012FF] text-white text-[11px] font-bold px-2 py-0.5 uppercase tracking-tight">
                    {pillar.testimonial.reachBadge.replace("\n", " · ")}
                  </span>
                </div>
                <p className="text-small-p font-bold tracking-tight leading-tight pt-1">
                  {pillar.testimonial.name}{" "}
                  <span className="font-normal text-black/75">
                    {pillar.testimonial.context}
                  </span>
                </p>
                <p className="text-details leading-[1.3] tracking-tight text-black/75">
                  {pillar.testimonial.role}
                </p>
                {pillar.testimonial.links.length > 0 && (
                  <div className="pt-2 flex flex-wrap gap-3 text-details tracking-tight">
                    {pillar.testimonial.links.map((lnk) => (
                      <a
                        key={lnk.url}
                        href={lnk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pseudo-underline is-active font-bold text-[#0012FF]"
                      >
                        {lnk.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== SECTION 3: PROOF OF WORK GRID PREVIEW ==================== */}
      <section className="relative z-10 px-(--grid-margin) py-[6svh] landscape:py-[8svh]">
        <div className="mx-auto w-full landscape:w-[36svw] mb-[4svh] text-small-p tracking-tight uppercase">
          <h2 className="with-block-pseudo with-brackets karo-bracket-header">
            <span className="karo-bracket-label inline-block overflow-hidden">
              PROOF OF WORK · SELECTED PROJECTS
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 landscape:grid-cols-4 gap-[12px] landscape:gap-[20px]">
          {featuredProof.map((item) => (
            <ProofCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-[4.5svh] flex justify-center">
          <PillButton href="/work" className="text-cta-xl">
            VIEW ALL WORK
          </PillButton>
        </div>
      </section>

      {/* ==================== SECTION 4: AGRIMA.DIARIES.JPG MACOS PREVIEW WINDOW ==================== */}
      <DiariesWindowSection />

      {/* ==================== SECTION 5: WORK OF A LIFETIME (Asymmetric Editorial Split) ==================== */}
      <section
        id="about"
        className="relative z-10 px-(--grid-margin) py-[7svh] landscape:py-[11svh] flex flex-col landscape:flex-row justify-between gap-10"
      >
        <div className="w-full landscape:w-5/16">
          <h2 className="text-xxxl font-bold leading-[0.8] tracking-normal">
            {PORTFOLIO_COPY.philosophy.eyebrow}{" "}
            <span className="inline-block align-middle text-details font-normal tracking-tight uppercase ml-2">
              ( MANIFESTO )
            </span>
          </h2>
        </div>

        <div className="w-full landscape:w-8/16 text-right flex flex-col items-end">
          <p
            ref={manifestoLeadRef}
            className="text-xxl font-bold leading-[0.9] tracking-normal"
          >
            {PORTFOLIO_COPY.philosophy.lead}
          </p>
          <p className="mt-[1.4em] text-xbig-p font-bold leading-[1.05] tracking-tight text-black/85 max-w-[34ch]">
            {PORTFOLIO_COPY.philosophy.contrast}
          </p>
          <p className="mt-[1.8em] text-big-p landscape:text-small-p leading-[1.15] tracking-tight text-[#0012FF] font-bold">
            {PORTFOLIO_COPY.philosophy.closing}
          </p>
        </div>
      </section>

      {/* ==================== SECTION 6: [BEHIND THE] WORK FULL-BLEED REEL PLAYER ==================== */}
      <StudioReelSection />

      {/* ==================== SECTION 7: TESTIMONIALS MACOS MARQUEE WINDOW ==================== */}
      <section
        id="testimonials"
        className="relative z-10 px-(--grid-margin) py-[6svh] landscape:py-[8svh]"
      >
        <div className="mx-auto w-full landscape:w-[36svw] mb-[4svh] text-small-p tracking-tight uppercase">
          <h2 className="with-block-pseudo with-brackets karo-bracket-header">
            <span className="karo-bracket-label inline-block overflow-hidden">
              TESTIMONIALS · VERIFIED VOICES
            </span>
          </h2>
        </div>

        <div className="mx-auto w-full max-w-[1280px] border border-black bg-white shadow-[0_20px_60px_rgba(0,0,0,0.08)] overflow-hidden">
          {/* Classic macOS Window Title Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-black bg-[#F4F4F4] text-details tracking-tight uppercase">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full border border-black bg-white inline-block" />
              <span className="w-3 h-3 rounded-full border border-black bg-[#0012FF] inline-block" />
              <span className="w-3 h-3 rounded-full border border-black bg-black inline-block" />
            </div>
            <span className="font-bold">Testimonials.marquee</span>
            <span>( HOVER TO PAUSE )</span>
          </div>

          <div className="py-6 landscape:py-8 bg-white">
            <TestimonialMarquee />
          </div>
        </div>
      </section>

      {/* ==================== SECTION 8: MY MARKETING BRAIN + AI. IN THAT ORDER. ==================== */}
      <section className="relative z-10 px-(--grid-margin) py-[8svh] landscape:py-[10svh] bg-white">
        <div className="flex flex-col landscape:flex-row justify-between items-start gap-8 mb-[5svh]">
          <div className="landscape:w-6/16">
            <p className="text-details tracking-tight uppercase text-[#0012FF] font-bold mb-2">
              [ PROCESS &amp; STACK ]
            </p>
            <h2 className="text-title-xxl font-bold leading-[0.84] tracking-normal">
              {PORTFOLIO_COPY.aiStackIntro.headline}
            </h2>
          </div>

          <div className="landscape:w-8/16 space-y-3 text-small-p leading-[1.35] tracking-tight">
            {PORTFOLIO_COPY.aiStackIntro.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className={
                  idx === 2 ? "font-bold text-[#0012FF]" : "text-black/85"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* 4 Tactile Stack Cards (Karocrafts Cassette Rhythm + Stagger) */}
        <div className="karo-stack-grid grid grid-cols-1 sm:grid-cols-2 landscape:grid-cols-4 gap-[16px] landscape:gap-[20px]">
          {AI_STACK.map((tool) => (
            <div
              key={tool.index}
              onMouseEnter={() => setCursorHoverLabel(tool.tag)}
              onMouseLeave={() => setCursorHoverLabel(null)}
              className="karo-stack-card group border border-black p-6 flex flex-col justify-between min-h-[260px] bg-white hover:bg-[#0012FF] hover:text-white transition-colors duration-300"
            >
              <div className="flex items-center justify-between text-details font-bold tracking-tight uppercase">
                <span>[ {tool.index} ]</span>
                <span>{tool.tag}</span>
              </div>

              <div className="my-6">
                <h3 className="text-title-l font-bold leading-[0.9] tracking-normal">
                  {tool.tool}
                </h3>
                <p className="mt-1 text-small-p font-bold tracking-tight uppercase opacity-75">
                  {tool.role}
                </p>
              </div>

              <p className="text-details leading-[1.3] tracking-tight opacity-85">
                {tool.note}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-details font-bold tracking-tight uppercase">
          [ {PORTFOLIO_COPY.aiStackIntro.footerTag} ]
        </p>
      </section>

      {/* ==================== SECTION 9: ABOUT ME + WHAT I LOVE (3-Emblem Spread) ==================== */}
      <section className="home-about-section relative z-10 bg-white border-t border-black/10">
        <div className="mx-auto w-full landscape:w-11/16 px-(--grid-margin) py-[8svh] landscape:py-[11svh] text-center flex flex-col items-center uppercase">
          <p className="text-details font-bold tracking-tight text-[#0012FF] mb-3">
            👋 HI, I&apos;M AGRIMA
          </p>
          <h2
            ref={bioHeadlineRef}
            className="text-xl landscape:text-title-xl font-bold leading-[0.92] tracking-tight max-w-[34ch]"
          >
            {PORTFOLIO_COPY.philosophy.bioHeadline}
          </h2>

          {/* 3 Spreading Cat Emblems (Exact C8hoLrd5.js 1s expo.inOut toggle burst) */}
          <div className="home-about-smileys relative my-[5svh] flex items-center justify-center h-[20svw] landscape:h-[6svw] w-full">
            <div ref={markLeftRef} className="absolute will-change-transform">
              <AgrimaMarkSvg
                color="#0012FF"
                className="w-[12svw] landscape:w-[3.6svw] h-auto"
              />
            </div>
            <div className="relative z-10 bg-white px-2">
              <img
                src="/images/agrima-cat.jpg"
                alt="Agrima Cat Mascot"
                className="w-[18svw] landscape:w-[5.6svw] h-auto object-contain mix-blend-multiply"
              />
            </div>
            <div ref={markRightRef} className="absolute will-change-transform">
              <AgrimaMarkSvg
                color="#0012FF"
                className="w-[12svw] landscape:w-[3.6svw] h-auto"
              />
            </div>
          </div>

          <p className="text-small-p leading-[1.25] tracking-tight max-w-[54ch]">
            <strong>{PORTFOLIO_COPY.philosophy.bioLead}</strong>
          </p>
          <p className="mt-3 text-details leading-[1.25] tracking-tight max-w-[56ch] text-black/80">
            {PORTFOLIO_COPY.philosophy.bioBody}
          </p>

          {/* What I Love: 3 Pillars */}
          <div className="mt-[6svh] w-full">
            <p className="text-details font-bold tracking-tight text-[#0012FF] mb-4">
              {PORTFOLIO_COPY.philosophy.whatILoveTitle}
            </p>
            <div className="grid grid-cols-1 landscape:grid-cols-3 gap-4 text-left">
              {PORTFOLIO_COPY.philosophy.whatILove.map((item) => (
                <div
                  key={item.num}
                  className="border border-black p-5 flex flex-col justify-between gap-4 bg-[#FAFAFA]"
                >
                  <span className="text-details font-bold text-[#0012FF]">
                    [ {item.num} ]
                  </span>
                  <p className="text-small-p font-bold leading-[1.2] tracking-tight">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Profile Links */}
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

          <div className="mt-[5.5svh] w-full landscape:w-5/10 text-small-p tracking-tight">
            <div className="with-block-pseudo with-brackets karo-bracket-header">
              <span className="karo-bracket-label inline-block overflow-hidden">
                WORK OF A LIFETIME
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

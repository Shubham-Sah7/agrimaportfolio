"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_COPY } from "@/lib/agrima-data";
import { NewsletterArrowSvg } from "@/lib/karo-svgs";
import FuzzyCritterFooter from "@/components/ui/fuzzy-critter-footer";
import { useKaro } from "./KaroContext";

const FLOATING_NOTES = [
  {
    tag: "01 / GET FOUND",
    text: "Google & AI search visibility that drives real leads.",
  },
  {
    tag: "02 / MAKE YOUR CASE",
    text: "Positioning, websites & copy people immediately get.",
  },
  {
    tag: "03 / MAKE IT LOVED",
    text: "Campaigns, events, packaging & memorable brand worlds.",
  },
  {
    tag: "STORYTELLING",
    text: "Strategy, narratives & creative direction that stick.",
  },
];

export function KaroFooter() {
  const { openTalkDrawer, setCursorHoverLabel } = useKaro();
  const blueSectionRef = useRef<HTMLDivElement>(null);
  const hoverAreaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInnerRef = useRef<HTMLDivElement>(null);
  const formElRef = useRef<HTMLFormElement>(null);

  const [noteIdx, setNoteIdx] = useState(0);
  const travelRef = useRef({ lastX: 0, lastY: 0, dist: 0 });

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (formElRef.current) {
        // Exact karocrafts 74ekNvW4.js ScrollTrigger underline wipe
        gsap.set(formElRef.current, { "--border-width": "0%" });
        gsap.to(formElRef.current, {
          "--border-width": "100%",
          ease: "expo.inOut",
          duration: 1,
          scrollTrigger: {
            trigger: formElRef.current,
            start: "top bottom",
            end: "bottom bottom",
            toggleActions: "none play none reset",
          },
        });
      }
    }, blueSectionRef);

    const onResize = () => {
      if (window.innerWidth < 1024) {
        if (cardRef.current) gsap.set(cardRef.current, { clearProps: "transform" });
        if (cardInnerRef.current) gsap.set(cardInnerRef.current, { clearProps: "transform" });
      }
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!hoverAreaRef.current || !cardRef.current || !cardInnerRef.current)
      return;
    if (window.innerWidth < 1024) return;

    const areaRect = hoverAreaRef.current.getBoundingClientRect();
    const relX = e.clientX - areaRect.left - areaRect.width / 2;
    const relY = e.clientY - areaRect.top - areaRect.height / 2;

    // Track total travel across blue block; switch card every 200px (exact 74ekNvW4.js threshold)
    const dx = e.clientX - travelRef.current.lastX;
    const dy = e.clientY - travelRef.current.lastY;
    if (travelRef.current.lastX !== 0 || travelRef.current.lastY !== 0) {
      travelRef.current.dist += Math.hypot(dx, dy);
      if (travelRef.current.dist >= 200) {
        travelRef.current.dist = 0;
        setNoteIdx((i) => (i + 1) % FLOATING_NOTES.length);
      }
    }
    travelRef.current.lastX = e.clientX;
    travelRef.current.lastY = e.clientY;

    gsap.to(cardRef.current, {
      x: relX * 0.28,
      y: relY * 0.28,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });

    gsap.to(cardInnerRef.current, {
      xPercent: -(relX / Math.max(areaRect.width, 1)) * 18,
      yPercent: -(relY / Math.max(areaRect.height, 1)) * 18,
      duration: 1,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
    if (cardInnerRef.current) {
      gsap.to(cardInnerRef.current, {
        xPercent: 0,
        yPercent: 0,
        duration: 0.8,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3500);
  };

  const handleCritterHover = useCallback(
    (hovering: boolean, holding: boolean) => {
      setCursorHoverLabel(
        holding ? "DRAGGING" : hovering ? "GRAB / HOP" : null
      );
    },
    [setCursorHoverLabel]
  );

  const activeNote = FLOATING_NOTES[noteIdx];

  return (
    <div className="relative z-10 w-full">
      {/* Giant Blue Contact CTA Section */}
      <section
        id="contact"
        ref={blueSectionRef}
        onClick={() => setNoteIdx((i) => (i + 1) % FLOATING_NOTES.length)}
        className="relative overflow-hidden bg-[#0012FF] text-white px-(--grid-margin) pt-10 lg:pt-[7svh] pb-6 lg:pb-[4svh] uppercase select-none"
      >
        <div
          ref={hoverAreaRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative flex flex-col items-center justify-center py-4 lg:py-[2svh]"
        >
          <h2 className="w-full text-center font-bold text-[14.2vw] sm:text-[15.5vw] lg:text-[13.5svw] leading-[0.82] lg:leading-[0.8] tracking-[-0.03em] lg:tracking-normal uppercase">
            I THINK THIS
            <br />
            HAS POTENTIAL
          </h2>

          {/* Interactive Floating Editorial Note Card (GSAP weighted tracking + counter parallax on desktop; stacked cleanly on mobile) */}
          <div
            ref={cardRef}
            className="pointer-events-none mt-5 mx-auto w-[90%] max-w-[320px] lg:mt-0 lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[19svw] bg-white text-black rounded-[22px] lg:rounded-[28px] p-4 lg:p-5 shadow-2xl border border-black overflow-hidden will-change-transform"
          >
            <div ref={cardInnerRef} className="will-change-transform">
              <p className="text-details font-bold text-[#0012FF] tracking-tight">
                [ {activeNote.tag} ]
              </p>
              <p className="mt-2 text-small-p font-bold leading-[1.1] tracking-tight normal-case">
                {activeNote.text}
              </p>
              <p className="mt-3 text-details tracking-tight uppercase opacity-60">
                ( US, I MEAN. )
              </p>
            </div>
          </div>
        </div>

        <p className="mx-auto mt-4 lg:mt-[1.5svh] mb-7 lg:mb-[4svh] text-center text-[13px] sm:text-small-p lg:text-xsmall-p lg:w-5/15 leading-[1.3] tracking-tight break-words">
          <strong>(US, I MEAN.)</strong> — REACH OUT AT{" "}
          <a
            href={`mailto:${PORTFOLIO_COPY.contact.email}`}
            onClick={(e) => e.stopPropagation()}
            className="underline font-bold"
          >
            {PORTFOLIO_COPY.contact.email}
          </a>{" "}
          OR LEAVE YOUR EMAIL BELOW.
        </p>

        {/* Bottom Inquiry Input + Direct Drawer Trigger */}
        <div
          className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-5 lg:gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <form
            ref={formElRef}
            onSubmit={handleQuickSubmit}
            className="pseudo-underline w-full lg:w-11/16 flex items-center justify-between pb-2"
          >
            <input
              id="footer-quick-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-label="Drop your email to talk"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={
                sent
                  ? "GOT IT — AGRIMA WILL REPLY SOON ✓"
                  : "Drop your email to talk"
              }
              className="w-full bg-transparent text-[18px] sm:text-xl lg:text-title-xl font-normal leading-[1.1] lg:leading-[0.95] tracking-normal text-white placeholder:text-white/90 focus:outline-none normal-case"
            />
            <button
              type="submit"
              aria-label="Send email"
              className="ml-3 shrink-0 hover:translate-x-1 transition-transform"
            >
              <NewsletterArrowSvg className="w-[28px] h-[28px] sm:w-[34px] sm:h-[34px] lg:w-[55px] lg:h-[55px]" />
            </button>
          </form>

          <div className="flex flex-wrap w-full lg:w-4/16 justify-between gap-2 text-details tracking-tight">
            <span>© AGRIMA DWIVEDI</span>
            <button
              type="button"
              onClick={openTalkDrawer}
              className="pseudo-underline uppercase font-bold"
            >
              TALK TO ME →
            </button>
          </div>
        </div>
      </section>

      {/* Interactive WebGL Fuzzy Critter Footer in Agrima's Brand */}
      <FuzzyCritterFooter
        wordmark="AGRIMA"
        name={PORTFOLIO_COPY.name}
        tagline="Growth, positioning & brand storytelling for ambitious teams."
        copyright="© 2026 AGRIMA DWIVEDI · BRAND & GROWTH"
        dropLabel="Drop the critters again"
        useNativeGrabCursor={false}
        onCritterHoverChange={handleCritterHover}
      />
    </div>
  );
}

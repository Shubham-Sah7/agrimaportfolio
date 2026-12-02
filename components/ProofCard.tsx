"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import type { ProofOfWorkItem } from "@/lib/agrima-data";
import { useKaro } from "./KaroContext";
import { BrutArrowSvg } from "@/lib/karo-svgs";
import { cn } from "@/lib/utils";

export function ProofCard({
  item,
  className,
}: {
  item: ProofOfWorkItem;
  className?: string;
}) {
  const { openProofById, setCursorHoverLabel } = useKaro();
  const visualRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!visualRef.current || !titleRef.current || !subRef.current) return;
      tlRef.current = gsap
        .timeline({ paused: true, defaults: { ease: "none", duration: 0.7 } })
        .to(visualRef.current, { scale: 1.05 })
        .to(
          [subRef.current, titleRef.current],
          { scale: 1.02, duration: 0.6, transformOrigin: "top left" },
          "<"
        )
        .addLabel("end");
    });

    return () => ctx.revert();
  }, []);

  const handleMouseEnter = () => {
    setCursorHoverLabel("READ");
    tlRef.current?.tweenTo("end", { ease: "expo.out" });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!visualRef.current) return;
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = gsap.utils.interpolate(
      2.5,
      -2.5,
      (e.clientX - rect.left) / rect.width
    );
    const yPct = gsap.utils.interpolate(
      2.5,
      -2.5,
      (e.clientY - rect.top) / rect.height
    );
    gsap.to(visualRef.current, {
      xPercent: xPct,
      yPercent: yPct,
      duration: 0.3,
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    setCursorHoverLabel(null);
    tlRef.current?.tweenTo(0, { ease: "expo.out" });
    if (visualRef.current) {
      gsap.to(visualRef.current, {
        xPercent: 0,
        yPercent: 0,
        duration: 0.3,
        overwrite: "auto",
      });
    }
  };

  return (
    <button
      type="button"
      onClick={() => openProofById(item.id)}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative block w-full text-left overflow-hidden border border-[#E8E8E8] hover:border-black bg-white/95 backdrop-blur-[2px] aspect-[4/4.35] p-4 sm:p-5 flex flex-col justify-between transition-colors duration-300 select-none",
        className
      )}
    >
      {/* Top Row: Title + Electric Accent Number Square */}
      <div className="relative z-10 flex items-start justify-between gap-3 w-full">
        <div className="pr-12 text-details leading-[1.2] tracking-tight text-black min-w-0">
          <p ref={titleRef} className="font-bold uppercase truncate">
            {item.title}
          </p>
          <p ref={subRef} className="mt-1 text-black/60 uppercase truncate">
            {item.shortLabel}
          </p>
        </div>

        <div
          className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 z-10 flex h-[44px] w-[44px] sm:h-[48px] sm:w-[48px] items-center justify-center text-white font-bold tracking-tight text-[13px] sm:text-[14px] lg:text-[0.95svw] transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundColor: item.accentColor }}
        >
          {item.badgeText}
        </div>
      </div>

      {/* Center GSAP Hover-Scaled & Pointer-Tracked Artwork Visual */}
      <div
        ref={visualRef}
        className="flex-1 w-full flex items-center justify-center overflow-hidden py-2 will-change-transform"
      >
        <ProofArtwork item={item} />
      </div>

      {/* Bottom Row: Pillar Tag & Arrow */}
      <div className="relative z-10 flex items-end justify-between gap-2 pt-2.5 border-t border-black/10 w-full">
        <span className="text-details tracking-tight uppercase text-[#0012FF] font-bold">
          {item.pillarLabel}
        </span>
        <BrutArrowSvg className="w-[14px] h-[14px] text-black transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </button>
  );
}

function ProofArtwork({ item }: { item: ProofOfWorkItem }) {
  if (item.imageSrc) {
    const isContain = item.imageFit === "contain";
    return (
      <div className="relative w-[92%] h-[92%] border border-black/15 bg-white overflow-hidden flex items-center justify-center shadow-[0_8px_22px_rgba(0,0,0,0.06)]">
        <img
          src={item.imageSrc}
          alt={item.title}
          className={
            isContain
              ? "w-full h-full object-contain p-1.5 bg-white select-none"
              : "w-full h-full object-cover object-center select-none"
          }
        />
        {item.gallery && item.gallery.length > 1 && (
          <span className="pointer-events-none absolute bottom-1.5 right-1.5 bg-black/80 text-white text-[9px] font-bold uppercase tracking-tight px-1.5 py-0.5">
            {item.gallery.length} VISUALS
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="w-[92%] h-[92%] border border-black/15 bg-[#FAFAFA] flex items-center justify-center text-details font-bold uppercase text-black/40">
      {item.title}
    </div>
  );
}

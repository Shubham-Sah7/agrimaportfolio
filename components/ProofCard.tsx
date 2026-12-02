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
  const bodyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!bodyRef.current || !titleRef.current || !subRef.current) return;
      tlRef.current = gsap
        .timeline({ paused: true, defaults: { ease: "none", duration: 0.7 } })
        .to(bodyRef.current, { scale: 1.05 })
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
    if (!bodyRef.current) return;
    if (window.innerWidth <= window.innerHeight) return;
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
    gsap.to(bodyRef.current, {
      xPercent: xPct,
      yPercent: yPct,
      duration: 0.3,
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    setCursorHoverLabel(null);
    tlRef.current?.tweenTo(0, { ease: "expo.out" });
    if (bodyRef.current) {
      gsap.to(bodyRef.current, {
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
        "group relative block w-full text-left overflow-hidden border border-[#E8E8E8] hover:border-black bg-white/95 backdrop-blur-[2px] aspect-[4/4.35] p-4 flex flex-col justify-between transition-colors duration-300 select-none",
        className
      )}
    >
      {/* Top Row: Title + Electric Accent Number Square */}
      <div className="flex items-start justify-between gap-3 w-full">
        <div className="pr-10 text-details leading-[1.15] tracking-tight text-black">
          <p ref={titleRef} className="font-bold uppercase">
            {item.title}
          </p>
          <p ref={subRef} className="mt-1 text-black/65 uppercase">
            {item.shortLabel}
          </p>
        </div>

        <div
          className="absolute top-0 right-0 z-10 flex h-[48px] w-[48px] items-center justify-center text-white font-bold tracking-tight text-[14px] landscape:text-[0.95svw] transition-transform duration-300 group-hover:scale-105"
          style={{ backgroundColor: item.accentColor }}
        >
          {item.badgeText}
        </div>
      </div>

      {/* Center GSAP Hover-Scaled & Pointer-Tracked Body */}
      <div ref={bodyRef} className="my-auto py-3 will-change-transform">
        <p className="text-small-p font-bold leading-[1.12] tracking-tight text-black line-clamp-4">
          {item.summary}
        </p>
      </div>

      {/* Bottom Row: Pillar Tag & Arrow */}
      <div className="flex items-end justify-between gap-2 pt-3 border-t border-black/10 w-full">
        <span className="text-details tracking-tight uppercase text-[#0012FF] font-bold">
          {item.pillarLabel}
        </span>
        <BrutArrowSvg className="w-[14px] h-[14px] text-black transition-transform duration-300 group-hover:translate-x-1" />
      </div>
    </button>
  );
}

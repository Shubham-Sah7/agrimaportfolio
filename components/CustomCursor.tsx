"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useKaro } from "./KaroContext";

export function CustomCursor() {
  const { cursorHoverLabel, isCursorHidden } = useKaro();
  const cursorRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.14, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.14, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, [role='button'], .cursor-hoverable"
      );
      setHoverInteractive(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!visible || isCursorHidden) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[10001] w-[32px] pointer-events-none flex items-center"
      style={{ willChange: "transform" }}
    >
      <img
        ref={imgRef}
        src="/img/cursor.png"
        alt=""
        className="w-[32px] h-auto origin-top-left transition-transform duration-200 ease-out"
        style={{
          transform: hoverInteractive
            ? "rotate(0deg) scale(1.15)"
            : "rotate(45deg) scale(1.3)",
        }}
      />
      {cursorHoverLabel && (
        <span className="ml-1 bg-white/95 text-[#0012FF] border border-[#0012FF] rounded-[50px] px-[0.35em] pt-[0.2em] pb-[0.1em] tracking-tight leading-[0.9] text-details landscape:text-xsmall-p uppercase font-bold whitespace-nowrap">
          {cursorHoverLabel}
        </span>
      )}
    </div>
  );
}

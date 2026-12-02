"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useKaro } from "./KaroContext";

export function CustomCursor() {
  const { cursorHoverLabel, isCursorHidden } = useKaro();
  const cursorRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  const hiddenRef = useRef(isCursorHidden);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    hiddenRef.current = isCursorHidden;
    if (isCursorHidden) {
      document.documentElement.classList.remove("karo-cursor-active");
    } else if (
      initializedRef.current &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      document.documentElement.classList.add("karo-cursor-active");
    }
  }, [isCursorHidden]);

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.12, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.12, ease: "power3.out" });

    const onMove = (e: MouseEvent | PointerEvent) => {
      if (!initializedRef.current) {
        initializedRef.current = true;
        gsap.set(el, { x: e.clientX, y: e.clientY });
        if (!hiddenRef.current) {
          document.documentElement.classList.add("karo-cursor-active");
        }
        setVisible(true);
      } else {
        setVisible(true);
        xTo(e.clientX);
        yTo(e.clientY);
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, input, textarea, [role='button'], .cursor-hoverable"
      );
      setHoverInteractive(Boolean(interactive));
    };

    const onLeave = () => {
      initializedRef.current = false;
      document.documentElement.classList.remove("karo-cursor-active");
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("karo-cursor-active");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  const showFallbackSvg = !imgLoaded || imgFailed;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[10010] pointer-events-none flex items-center transition-opacity duration-150"
      style={{
        willChange: "transform, opacity",
        opacity: visible && !isCursorHidden ? 1 : 0,
      }}
    >
      <div
        className="relative w-[28px] h-[28px] origin-top-left transition-transform duration-200 ease-out"
        style={{
          transform: hoverInteractive
            ? "rotate(0deg) scale(1.1)"
            : "rotate(12deg) scale(1)",
        }}
      >
        {!imgFailed && (
          <img
            src="/img/cursor.png"
            alt=""
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`w-[30px] h-auto select-none ${
              imgLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {showFallbackSvg && (
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 w-full h-full drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]"
          >
            <path
              d="M4 3L23 13.5L13.5 16L10 25L4 3Z"
              fill={hoverInteractive ? "#0012FF" : "#FFFFFF"}
              stroke="#000000"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      {cursorHoverLabel && (
        <span className="ml-1.5 bg-white/95 text-[#0012FF] border border-[#0012FF] rounded-[50px] px-[0.45em] pt-[0.22em] pb-[0.12em] tracking-tight leading-[0.9] text-[11px] lg:text-[12px] uppercase font-bold whitespace-nowrap shadow-sm">
          {cursorHoverLabel}
        </span>
      )}
    </div>
  );
}

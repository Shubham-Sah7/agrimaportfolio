"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useKaro } from "./KaroContext";
import { TASTE_MODE_STICKERS } from "@/lib/agrima-data";

interface FloatingEntity {
  el: HTMLDivElement;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
}

export function KaroModeOverlay() {
  const { isTasteMode } = useKaro();
  const [rendered, setRendered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scaleTlRef = useRef<gsap.core.Timeline | null>(null);
  const tickRef = useRef<(() => void) | null>(null);
  const isActiveRef = useRef(isTasteMode);

  useEffect(() => {
    isActiveRef.current = isTasteMode;
    if (isTasteMode) {
      const raf = window.requestAnimationFrame(() => setRendered(true));
      return () => window.cancelAnimationFrame(raf);
    }

    if (scaleTlRef.current) {
      // Exact karocrafts DY0lHvEt.js reverse shrink tween on expo.out
      scaleTlRef.current.tweenTo(0, {
        ease: "expo.out",
        duration: 0.7,
        onComplete: () => {
          if (!isActiveRef.current) {
            setRendered(false);
          }
        },
      });
    } else {
      const raf = window.requestAnimationFrame(() => setRendered(false));
      return () => window.cancelAnimationFrame(raf);
    }
  }, [isTasteMode]);

  useEffect(() => {
    if (!rendered || !containerRef.current) return;

    const nodes = Array.from(
      containerRef.current.querySelectorAll<HTMLDivElement>(
        ".taste-mode-sticker"
      )
    );
    if (nodes.length === 0) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const entities: FloatingEntity[] = [];

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const w = rect.width || 220;
      const h = rect.height || 100;
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.7 + Math.random() * 2.2;
      const startX = Math.random() * Math.max(vw - w, 60);
      const startY = Math.random() * Math.max(vh - h, 60);
      const startRot = Math.random() * 24 - 12;
      const rotSpeed =
        (0.08 + Math.random() * 0.2) * (Math.random() < 0.5 ? -1 : 1);

      gsap.set(el, { x: startX, y: startY, rotateZ: startRot });
      entities.push({
        el,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        rotation: startRot,
        rotationSpeed: rotSpeed,
      });
    });

    const tick = () => {
      const curW = window.innerWidth;
      const curH = window.innerHeight;

      for (const item of entities) {
        const rect = item.el.getBoundingClientRect();
        let x = Number(gsap.getProperty(item.el, "x")) || 0;
        let y = Number(gsap.getProperty(item.el, "y")) || 0;
        const margin = Math.max(rect.width, rect.height) * 0.12;

        x += item.vx;
        y += item.vy;
        item.rotation += item.rotationSpeed;

        let bounced = false;
        if (x + margin <= 0 || x + rect.width - margin * 2 >= curW) {
          item.vx *= -1;
          bounced = true;
          x = Math.max(-margin, Math.min(curW - rect.width + margin * 2, x));
        }
        if (y + margin <= 0 || y + rect.height - margin * 2 >= curH) {
          item.vy *= -1;
          bounced = true;
          y = Math.max(-margin, Math.min(curH - rect.height + margin * 2, y));
        }

        if (bounced && Math.random() < 0.5) {
          item.rotationSpeed *= -1;
        }

        gsap.set(item.el, {
          x,
          y,
          rotateZ: item.rotation,
        });
      }
    };

    tickRef.current = tick;
    gsap.ticker.add(tick);

    scaleTlRef.current?.kill();
    scaleTlRef.current = gsap
      .timeline({ paused: true })
      .fromTo(nodes, { scale: 0 }, { scale: 1, ease: "none", duration: 1 })
      .addLabel("end");
    scaleTlRef.current.tweenTo("end", { ease: "expo.out" });

    return () => {
      gsap.ticker.remove(tick);
      scaleTlRef.current?.kill();
      scaleTlRef.current = null;
      gsap.set(nodes, { clearProps: "all" });
    };
  }, [rendered]);

  if (!rendered) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[10000] pointer-events-none overflow-hidden select-none"
    >
      {TASTE_MODE_STICKERS.map((s, idx) => (
        <div
          key={idx}
          style={{
            backgroundColor: s.bg,
            color: s.fg,
            borderColor: s.border,
          }}
          className="taste-mode-sticker absolute top-0 left-0 border-2 rounded-[24px] px-5 py-3.5 shadow-xl max-w-[260px] will-change-transform"
        >
          <p className="text-small-p font-bold tracking-tight leading-none uppercase">
            {s.text}
          </p>
          <p className="mt-1 text-details tracking-tight leading-none uppercase opacity-85">
            {s.sub}
          </p>
        </div>
      ))}
    </div>
  );
}

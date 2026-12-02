"use client";

import React from "react";
import { KaroProvider } from "./KaroContext";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./CustomCursor";
import { KaroHeader } from "./KaroHeader";
import { KaroModeOverlay } from "./KaroModeOverlay";
import { KaroFooter } from "./KaroFooter";

export function KaroShell({ children }: { children: React.ReactNode }) {
  return (
    <KaroProvider>
      <Preloader />
      <CustomCursor />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999] opacity-[0.045] mix-blend-multiply"
        style={{
          backgroundImage: 'url("/img/noise.png")',
          backgroundRepeat: "repeat",
        }}
      />

      <KaroHeader />
      <KaroModeOverlay />

      <main className="relative min-h-screen w-full">{children}</main>

      <KaroFooter />
    </KaroProvider>
  );
}

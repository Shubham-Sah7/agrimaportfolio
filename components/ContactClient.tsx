"use client";

import React, { useState } from "react";
import { PillButton } from "./PillButton";
import { BrutArrowSvg } from "@/lib/karo-svgs";
import { PORTFOLIO_COPY } from "@/lib/agrima-data";
import { useKaro } from "./KaroContext";

export function ContactClient() {
  const { openTalkDrawer } = useKaro();
  const [noteOpen, setNoteOpen] = useState(true);

  return (
    <div className="relative min-h-dvh bg-white text-black px-(--grid-margin) pt-[10svh] pb-[6svh] overflow-hidden flex flex-col justify-between">
      <div className="flex flex-col landscape:flex-row justify-between items-start gap-10 my-auto py-8">
        {/* Left Info Column */}
        <div className="w-full landscape:w-7/16 pt-[2svh] z-10">
          <h1 className="text-xxxl font-bold leading-[0.84] tracking-normal">
            I think this
            <br />
            has potential.
            <br />
            <span className="text-[#0012FF]">(Us, I mean.)</span>
          </h1>

          <p className="mt-[5svh] text-details tracking-tight uppercase">
            ( TALK TO ME )
          </p>

          <div className="mt-[2.5svh] space-y-6">
            <div>
              <p className="text-details tracking-tight uppercase text-black/80">
                DIRECT EMAIL:
              </p>
              <a
                href={`mailto:${PORTFOLIO_COPY.contact.email}`}
                className="pseudo-underline inline-block text-xbig-p font-normal tracking-tight text-[#0012FF]"
              >
                {PORTFOLIO_COPY.contact.email}
              </a>
            </div>

            <div className="flex flex-wrap gap-6">
              <div>
                <p className="text-details tracking-tight uppercase text-black/80">
                  LINKEDIN:
                </p>
                <a
                  href={PORTFOLIO_COPY.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pseudo-underline inline-block text-small-p font-bold tracking-tight text-black"
                >
                  /in/agrimadwivedi ↗
                </a>
              </div>
              <div>
                <p className="text-details tracking-tight uppercase text-black/80">
                  TWITTER:
                </p>
                <a
                  href={PORTFOLIO_COPY.contact.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pseudo-underline inline-block text-small-p font-bold tracking-tight text-black"
                >
                  @agrimaDw ↗
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <PillButton
                onClick={openTalkDrawer}
                className="text-small-p landscape:text-details"
              >
                <span>OR USE FORM HERE</span>
                <BrutArrowSvg className="w-[12px] h-[12px]" />
              </PillButton>
              <PillButton
                href="/resume"
                className="text-small-p landscape:text-details"
              >
                VIEW RESUME
              </PillButton>
            </div>
          </div>
        </div>

        {/* Right Layered Interactive Editorial Collage (Karocrafts Contact aesthetic) */}
        <div className="relative w-full landscape:w-8/16 min-h-[54svh] landscape:min-h-[70svh] flex items-center justify-center select-none">
          {/* Layer 1: Chrome Hero Visual Backdrop Card */}
          <div className="relative w-[86%] landscape:w-[70%] border border-black bg-white p-4 shadow-xl">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-tight border-b border-black/15 pb-2 mb-3">
              <span>Agrima_Portfolio.preview</span>
              <span>[ A TASTEFUL MARKETER ]</span>
            </div>
            <img
              src="/images/agrima-hero.jpg"
              alt="Agrima Dwivedi Chrome Editorial"
              className="w-full h-auto object-contain mix-blend-multiply max-h-[46svh]"
            />
          </div>

          {/* Layer 2: Floating Urban Dictionary Note */}
          {noteOpen && (
            <div
              onClick={() => setNoteOpen(false)}
              className="absolute bottom-[8%] left-[2%] landscape:left-[-4%] z-30 w-[68%] landscape:w-[52%] bg-[#FFFCEB] border border-black p-4 shadow-2xl cursor-pointer"
              title="Click to minimize note"
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-tight border-b border-black/15 pb-1.5 mb-2">
                <span>Notes.app — Urban Dictionary</span>
                <span>×</span>
              </div>
              <p className="text-small-p font-bold tracking-tight">
                A Tasteful Marketer
              </p>
              <p className="mt-1 text-details leading-[1.3] tracking-tight text-black/85">
                Someone who understands user funnels and helps your brand get
                discovered, remembered, and loved.
              </p>
            </div>
          )}

          {/* Layer 3: Interactive Blue Pill Sticker */}
          <button
            type="button"
            onClick={() => setNoteOpen((v) => !v)}
            className="absolute top-[10%] right-[2%] z-40 bg-[#0012FF] text-white px-4 py-2 rounded-[50px] text-details font-bold uppercase tracking-tight shadow-lg hover:scale-105 transition-transform"
          >
            {noteOpen ? "HIDE NOTE" : "OPEN URBAN DICTIONARY NOTE"}
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-details tracking-tight uppercase">
        <span>[ AGRIMA DWIVEDI ]</span>
        <span>[ NO AI SLOP ]</span>
      </div>
    </div>
  );
}

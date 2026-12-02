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
    <div className="relative min-h-dvh bg-white text-black px-(--grid-margin) pt-[84px] sm:pt-[10svh] pb-[6svh] overflow-hidden flex flex-col justify-between">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-10 my-auto py-4 sm:py-8">
        {/* Left Info Column */}
        <div className="w-full lg:w-7/16 pt-[1svh] lg:pt-[2svh] z-10">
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
                className="pseudo-underline inline-block text-xbig-p font-normal tracking-tight text-[#0012FF] break-all sm:break-normal"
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
                className="text-small-p lg:text-details"
              >
                <span>OR USE FORM HERE</span>
                <BrutArrowSvg className="w-[12px] h-[12px]" />
              </PillButton>
              <PillButton
                href="/resume"
                className="text-small-p lg:text-details"
              >
                VIEW RESUME
              </PillButton>
            </div>
          </div>
        </div>

        {/* Right Layered Interactive Editorial Collage */}
        <div className="relative w-full lg:w-8/16 min-h-auto lg:min-h-[70svh] flex flex-col sm:flex-row items-center justify-center gap-4 select-none">
          {/* Layer 1: Backdrop Portrait Card */}
          <div className="relative w-full max-w-[340px] sm:w-[82%] sm:max-w-[420px] lg:w-[70%] border border-black bg-white p-3 sm:p-4 shadow-xl">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-tight border-b border-black/15 pb-2 mb-3">
              <span>Agrima_GoldenHour.jpg</span>
              <span>[ BRAND &amp; GROWTH ]</span>
            </div>
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#FAFAFA]">
              <img
                src="/images/agrima/golden-hour.jpg"
                alt="Agrima Dwivedi outdoors at golden hour"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Layer 2: Floating Urban Dictionary Note */}
          {noteOpen && (
            <div
              onClick={() => setNoteOpen(false)}
              className="w-full max-w-[340px] sm:max-w-none sm:w-[68%] lg:w-[52%] sm:absolute sm:bottom-[8%] sm:left-[2%] lg:left-[-4%] z-30 bg-[#FFFCEB] border border-black p-4 shadow-2xl cursor-pointer"
              title="Click to minimize note"
            >
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-tight border-b border-black/15 pb-1.5 mb-2">
                <span>Notes.app — Urban Dictionary</span>
                <span>×</span>
              </div>
              <p className="text-small-p font-bold tracking-tight">
                Agrima Dwivedi
              </p>
              <p className="mt-1 text-details leading-[1.3] tracking-tight text-black/85">
                Builds sharp positioning, brand storytelling, and compounding
                organic growth systems people remember.
              </p>
            </div>
          )}

          {/* Layer 3: Interactive Blue Pill Sticker */}
          <button
            type="button"
            onClick={() => setNoteOpen((v) => !v)}
            className="sm:absolute sm:top-[6%] sm:right-[2%] z-40 bg-[#0012FF] text-white px-4 py-2 rounded-[50px] text-[11px] sm:text-details font-bold uppercase tracking-tight shadow-lg hover:scale-105 transition-transform"
          >
            {noteOpen ? "HIDE NOTE" : "OPEN URBAN DICTIONARY NOTE"}
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-details tracking-tight uppercase">
        <span>[ AGRIMA DWIVEDI ]</span>
        <span>[ BRAND STORYTELLING ]</span>
      </div>
    </div>
  );
}

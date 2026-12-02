"use client";

import React from "react";
import { PORTFOLIO_COPY, RESUME_SECTIONS } from "@/lib/agrima-data";
import { PillButton } from "./PillButton";
import { useKaro } from "./KaroContext";

export function ResumeClient() {
  const { openTalkDrawer } = useKaro();

  return (
    <div className="min-h-screen bg-white text-black px-(--grid-margin) pt-[84px] sm:pt-[96px] lg:pt-[10svh] pb-[12svh]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-[7svh]">
        <div className="flex items-end gap-4 sm:gap-7">
          <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden border border-black/20 shrink-0 mb-1">
            <img
              src="/images/agrima/transit.jpg"
              alt="Agrima Dwivedi"
              className="w-full h-full object-cover object-[50%_40%]"
            />
          </div>
          <div>
            <p className="text-details font-bold tracking-tight uppercase text-[#0012FF] mb-2">
              [ CURRICULUM VITAE ]
            </p>
            <h1 className="text-title-xxxl font-bold leading-[0.82] tracking-normal">
              Agrima
              <br />
              Dwivedi
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 sm:gap-3">
          <PillButton
            onClick={() => window.print()}
            className="text-details"
          >
            PRINT / SAVE PDF
          </PillButton>
          <PillButton
            href={PORTFOLIO_COPY.contact.linkedin}
            external
            className="text-details"
          >
            LINKEDIN ↗
          </PillButton>
          <PillButton
            variant="solid-blue"
            onClick={openTalkDrawer}
            className="text-details"
          >
            TALK TO ME →
          </PillButton>
        </div>
      </div>

      <div className="space-y-6 sm:space-y-8 border-t border-black/15 pt-6 sm:pt-8">
        {RESUME_SECTIONS.map((sec) => (
          <div
            key={sec.label}
            className="flex flex-col lg:flex-row justify-between gap-3 sm:gap-4 border-b border-black/15 pb-6 sm:pb-8"
          >
            <div className="w-full lg:w-5/16 text-details font-bold tracking-tight uppercase text-[#0012FF]">
              {sec.label}
            </div>
            <div className="w-full lg:w-10/16 space-y-3 sm:space-y-4 text-[13px] sm:text-small-p leading-[1.45] tracking-tight uppercase">
              {sec.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

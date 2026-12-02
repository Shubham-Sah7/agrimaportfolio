"use client";

import React from "react";
import { PORTFOLIO_COPY, RESUME_SECTIONS } from "@/lib/agrima-data";
import { PillButton } from "./PillButton";
import { useKaro } from "./KaroContext";

export function ResumeClient() {
  const { openTalkDrawer } = useKaro();

  return (
    <div className="min-h-screen bg-white text-black px-(--grid-margin) pt-[10svh] pb-[12svh]">
      <div className="flex flex-col landscape:flex-row landscape:items-end justify-between gap-6 mb-[7svh]">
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

        <div className="flex flex-wrap gap-3">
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

      <div className="space-y-8 border-t border-black/15 pt-8">
        {RESUME_SECTIONS.map((sec) => (
          <div
            key={sec.label}
            className="flex flex-col landscape:flex-row justify-between gap-4 border-b border-black/15 pb-8"
          >
            <div className="w-full landscape:w-5/16 text-details font-bold tracking-tight uppercase text-[#0012FF]">
              {sec.label}
            </div>
            <div className="w-full landscape:w-10/16 space-y-4 text-small-p leading-[1.4] tracking-tight uppercase">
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

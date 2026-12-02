"use client";

import React, { useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronsRight,
  Clapperboard,
  Info,
  Layers,
  PanelLeft,
  Pencil,
  RotateCw,
  Search,
  Share2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useKaro } from "./KaroContext";
import { PillButton } from "./PillButton";
import { PORTFOLIO_COPY } from "@/lib/agrima-data";

interface DiaryTileMeta {
  id: string;
  label: string;
  caption: string;
  proofId: string;
}

const DIARY_TILES: DiaryTileMeta[] = [
  {
    id: "skyline-dusk",
    label: "SKYLINE NOTES",
    caption: "Global travel & brand perspective",
    proofId: "gff-landing-page",
  },
  {
    id: "hi-agrima",
    label: "HI, I’M AGRIMA",
    caption: "Growth, positioning & brand storytelling",
    proofId: "bl-pr-video",
  },
  {
    id: "hammock-coffee",
    label: "MORNING STRATEGY",
    caption: "Marketing brain + clarity before tactics",
    proofId: "traffic-case-studies",
  },
  {
    id: "make-a-case",
    label: "02 / MAKE YOUR CASE",
    caption: "Bluelearn PR narrative & launch craft",
    proofId: "bl-pr-video",
  },
  {
    id: "verandah-pause",
    label: "WORK OF A LIFETIME",
    caption: "Personal more than productive",
    proofId: "gff-booth-merch",
  },
  {
    id: "taste-first",
    label: "BRAND VOICE",
    caption: "Taste & narrative over templates.",
    proofId: "gff-landing-page",
  },
  {
    id: "boss-cats",
    label: "DESK SUPERVISORS",
    caption: "Studio co-founders watching every funnel audit",
    proofId: "newsletter-system",
  },
  {
    id: "story-growth",
    label: "LIFE & WORK DIARIES",
    caption: "Honest storytelling across every medium",
    proofId: "linkedin-growth",
  },
  {
    id: "golden-hour",
    label: "AGRIMA DWIVEDI",
    caption: "180K B2B LinkedIn & 9.78M search impressions",
    proofId: "linkedin-growth",
  },
];

export function DiariesWindowSection() {
  const { openProofById, setCursorHoverLabel } = useKaro();
  const [showInfoBadges, setShowInfoBadges] = useState(false);
  const [zoomTight, setZoomTight] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState<number | null>(null);
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(window.location.href);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 1800);
    }
  };

  return (
    <section
      aria-label="Agrima Marketing Diaries Preview Window"
      className="relative z-10 px-(--grid-margin) pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-[9svh] lg:pb-[6svh]"
    >
      <div className="mx-auto w-full sm:w-[440px] lg:w-[36svw] mb-8 lg:mb-[6svh] text-[11px] sm:text-small-p tracking-tight uppercase">
        <h2 className="with-block-pseudo with-brackets karo-bracket-header">
          <span className="karo-bracket-label inline-block overflow-hidden">
            FIELD NOTES · VISUAL DIARIES
          </span>
        </h2>
      </div>

      {/* macOS Preview Window Frame (Exact Karo.diaries.jpg aesthetics) */}
      <div className="mx-auto w-full max-w-[980px] rounded-[12px] border border-black/20 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.12)] overflow-hidden">
        {/* Authentic Preview Titlebar */}
        <div className="flex items-center justify-between gap-3 px-3.5 sm:px-5 py-2.5 bg-[#F2F2F2] border-b border-black/10 text-black/75 select-none">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/10 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/10 inline-block" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/10 inline-block" />
            </div>

            <div className="hidden sm:flex items-center gap-1 text-black/50 pl-2">
              <PanelLeft className="w-4 h-4" />
              <ChevronDown className="w-3 h-3" />
            </div>

            <span className="text-[13px] font-bold tracking-[-0.02em] text-black truncate">
              Agrima.diaries.jpg
            </span>
          </div>

          {/* Interactive Preview Toolbar Actions */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 text-black/55 shrink-0">
            <button
              type="button"
              onClick={() => setShowInfoBadges((v) => !v)}
              title="Toggle project captions"
              aria-label="Toggle info overlay"
              className={`hover:text-[#0012FF] transition-colors ${
                showInfoBadges ? "text-[#0012FF]" : ""
              }`}
            >
              <Info className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomTight(false)}
              title="Zoom out grid"
              aria-label="Zoom out"
              className="hidden sm:inline-flex hover:text-black transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoomTight(true)}
              title="Zoom in grid"
              aria-label="Zoom in"
              className="hidden sm:inline-flex hover:text-black transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleShare}
              title="Copy portfolio link"
              aria-label="Share link"
              className="hover:text-[#0012FF] transition-colors"
            >
              {copiedNotice ? (
                <Check className="w-4 h-4 text-[#0012FF]" />
              ) : (
                <Share2 className="w-4 h-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setShowInfoBadges((v) => !v)}
              title="Toggle editorial notes"
              aria-label="Markup notes"
              className="hidden sm:inline-flex hover:text-black transition-colors"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setHighlightedIdx((prev) =>
                  prev === null ? 0 : (prev + 1) % DIARY_TILES.length
                )
              }
              title="Cycle highlight"
              aria-label="Rotate highlight"
              className="hover:text-[#0012FF] transition-colors"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <ChevronsRight className="hidden md:block w-4 h-4 opacity-50" />
            <Search className="hidden md:block w-4 h-4 opacity-50" />
          </div>
        </div>

        {/* White Preview Canvas Body */}
        <div
          className={`bg-white transition-all duration-300 ${
            zoomTight ? "p-2.5 sm:p-5" : "p-3 sm:p-10 lg:p-14"
          }`}
        >
          {/* Exact 3x3 Square Collage Grid */}
          <div className="mx-auto max-w-[660px] grid grid-cols-3 gap-[5px] sm:gap-[8px]">
            {/* TILE 1: Waterfront Skyline at Golden Hour + Yellow Editorial Overlay */}
            <DiaryTileFrame
              meta={DIARY_TILES[0]}
              highlighted={highlightedIdx === 0}
              showInfo={showInfoBadges}
              cornerIcon="layers"
              onOpen={() => openProofById(DIARY_TILES[0].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <img
                src="/images/agrima/skyline.jpg"
                alt="Agrima Dwivedi overlooking the skyline at dusk"
                className="w-full h-full object-cover object-[35%_52%] scale-105 group-hover:scale-115 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35" />
              <p className="absolute top-[14%] inset-x-3 text-center font-serif italic text-[11px] sm:text-[14px] leading-[1.08] text-[#F7C948] drop-shadow">
                making brands
                <br />
                hard to ignore
              </p>
            </DiaryTileFrame>

            {/* TILE 2: Iconic Electric Cobalt #0012FF "Hi, i'm agrima*" Card with Real Portrait */}
            <DiaryTileFrame
              meta={DIARY_TILES[1]}
              highlighted={highlightedIdx === 1}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[1].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#0012FF] p-3 sm:p-4 flex flex-col justify-between text-white relative overflow-hidden">
                <div className="mt-1 sm:mt-3 z-10">
                  <span className="block font-serif italic text-[26px] sm:text-[42px] leading-[0.8] tracking-[-0.04em]">
                    Hi,
                  </span>
                  <div className="mt-1 sm:mt-2 flex items-baseline gap-0.5 sm:gap-1 font-bold text-[11px] sm:text-[23px] leading-none tracking-[-0.06em]">
                    <span>i&apos;m</span>
                    <span className="bg-black text-white px-1 sm:px-1.5 py-0.5 inline-block">
                      agrima*
                    </span>
                  </div>
                </div>
                <div className="pointer-events-none absolute -right-2 -bottom-2 w-[54%] aspect-square rounded-full border-2 border-white overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-500">
                  <img
                    src="/images/agrima/golden-hour.jpg"
                    alt="Agrima Dwivedi portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </DiaryTileFrame>

            {/* TILE 3: Morning Coffee in Hammock + Translucent Overlay */}
            <DiaryTileFrame
              meta={DIARY_TILES[2]}
              highlighted={highlightedIdx === 2}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[2].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <img
                src="/images/agrima/hammock-coffee.jpg"
                alt="Agrima smiling with morning coffee in a hammock"
                className="w-full h-full object-cover object-top scale-105 group-hover:scale-115 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <div className="absolute inset-0 flex flex-col items-start justify-end p-2.5 sm:p-3 text-left text-white/95 font-bold text-[11px] sm:text-[15px] leading-[0.95] tracking-[-0.05em] drop-shadow">
                <span>marketing</span>
                <span>*brain</span>
                <span>first</span>
              </div>
            </DiaryTileFrame>

            {/* TILE 4: Transit Focus Portrait + Magazine Cutout Words */}
            <DiaryTileFrame
              meta={DIARY_TILES[3]}
              highlighted={highlightedIdx === 3}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[3].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <img
                src="/images/agrima/transit.jpg"
                alt="Agrima Dwivedi candid portrait while traveling"
                className="w-full h-full object-cover object-[50%_38%] scale-105 group-hover:scale-115 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/15" />
              <span className="absolute top-2 left-1.5 sm:top-3 sm:left-2 bg-white text-black font-bold text-[9px] sm:text-[15px] px-1 sm:px-1.5 py-0.5 tracking-tight -rotate-3 shadow">
                make
              </span>
              <span className="absolute top-2 right-7 sm:top-3 sm:right-9 bg-white text-black font-bold text-[9px] sm:text-[15px] px-1 sm:px-1.5 py-0.5 tracking-tight rotate-3 shadow">
                a
              </span>
              <span className="absolute bottom-2 left-1.5 sm:bottom-3 sm:left-2 bg-[#0012FF] text-white font-bold text-[9px] sm:text-[13px] px-1 sm:px-1.5 py-0.5 tracking-tight rotate-2 shadow">
                tasteful
              </span>
              <span className="absolute bottom-2 right-1.5 sm:bottom-3 sm:right-2 bg-white text-black font-bold text-[9px] sm:text-[14px] px-1 sm:px-1.5 py-0.5 tracking-tight -rotate-2 shadow">
                case
              </span>
            </DiaryTileFrame>

            {/* TILE 5: Verandah Mirror Candid + Editorial Stamp */}
            <DiaryTileFrame
              meta={DIARY_TILES[4]}
              highlighted={highlightedIdx === 4}
              showInfo={showInfoBadges}
              cornerIcon="layers"
              onOpen={() => openProofById(DIARY_TILES[4].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#E5DEC9] relative overflow-hidden">
                <img
                  src="/images/agrima/verandah.jpg"
                  alt="Agrima on a palm-lined verandah"
                  className="w-full h-full object-cover object-[50%_30%] group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 left-2 bg-black text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-tight px-1.5 py-0.5 transition-opacity duration-200 group-hover:opacity-0">
                  WORK OF A LIFETIME
                </span>
              </div>
            </DiaryTileFrame>

            {/* TILE 6: Iconic Deep Crimson #78040C + Soft Cobalt Typographic Tile */}
            <DiaryTileFrame
              meta={DIARY_TILES[5]}
              highlighted={highlightedIdx === 5}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[5].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#78040C] flex items-center justify-center p-2 text-center">
                <span className="text-[#8CA4FF] font-bold text-[18px] sm:text-[28px] leading-[0.86] tracking-[-0.08em] group-hover:scale-105 transition-transform duration-300">
                  taste over
                  <br />
                  templates
                </span>
              </div>
            </DiaryTileFrame>

            {/* TILE 7: Agrima's Two Real Black Cats on Wooden Desk */}
            <DiaryTileFrame
              meta={DIARY_TILES[6]}
              highlighted={highlightedIdx === 6}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[6].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#2A1D16] relative overflow-hidden">
                <img
                  src="/images/agrima/cats-desk.jpg"
                  alt="Agrima's two black cats perched on her wooden work desk"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-[14%] left-[12%] w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#0012FF] shadow-sm" />
                <span className="absolute bottom-[16%] right-[14%] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F7C948] shadow-sm" />
              </div>
            </DiaryTileFrame>

            {/* TILE 8: Mirror Peace-Sign Selfie + Cutout Editorial Notes */}
            <DiaryTileFrame
              meta={DIARY_TILES[7]}
              highlighted={highlightedIdx === 7}
              showInfo={showInfoBadges}
              cornerIcon="layers"
              onOpen={() => openProofById(DIARY_TILES[7].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#DCD6CA] relative overflow-hidden">
                <img
                  src="/images/agrima/mirror-peace.jpg"
                  alt="Agrima taking a casual mirror selfie with a peace sign"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-[12%] left-[10%] bg-white/90 px-1 text-[#0012FF] font-bold text-[10px] sm:text-[13px] tracking-tight">
                  story
                </span>
                <span className="absolute top-[42%] left-[8%] bg-white/90 px-1 text-[#0012FF] font-bold text-[10px] sm:text-[13px] tracking-tight">
                  growth
                </span>
                <span className="absolute bottom-[14%] right-[10%] bg-white/90 px-1 text-[#0012FF] font-bold text-[10px] sm:text-[13px] tracking-tight">
                  taste
                </span>
              </div>
            </DiaryTileFrame>

            {/* TILE 9: Sunlit Golden-Hour Park Portrait + Brand Stamp */}
            <DiaryTileFrame
              meta={DIARY_TILES[8]}
              highlighted={highlightedIdx === 8}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[8].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#F7F8FA] relative overflow-hidden">
                <img
                  src="/images/agrima/golden-hour.jpg"
                  alt="Agrima Dwivedi smiling outdoors in golden hour sunlight"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 right-2 bg-[#0012FF] text-white text-[7px] sm:text-[10px] font-bold uppercase tracking-tight px-1 sm:px-1.5 py-0.5 shadow transition-opacity duration-200 group-hover:opacity-0">
                  BRAND &amp; GROWTH
                </span>
              </div>
            </DiaryTileFrame>
          </div>

          {/* Centered Bottom Pill CTA(s) inside Preview Sheet */}
          <div className="mt-7 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
            <PillButton
              href={PORTFOLIO_COPY.contact.linkedin}
              external
              className="text-small-p sm:text-cta-m px-[1.2em] pt-[0.35em] pb-[0.28em]"
            >
              LINKEDIN
            </PillButton>
            <PillButton
              href={PORTFOLIO_COPY.contact.twitter}
              external
              className="text-small-p sm:text-cta-m px-[1.2em] pt-[0.35em] pb-[0.28em]"
            >
              TWITTER / X
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}

function DiaryTileFrame({
  meta,
  highlighted,
  showInfo,
  cornerIcon,
  onOpen,
  onHoverChange,
  children,
}: {
  meta: DiaryTileMeta;
  highlighted: boolean;
  showInfo: boolean;
  cornerIcon: "layers" | "reel";
  onOpen: () => void;
  onHoverChange: (hover: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      aria-label={`${meta.label} — ${meta.caption}`}
      className={`group relative aspect-square w-full overflow-hidden text-left focus:outline-none ${
        highlighted ? "ring-2 ring-[#0012FF] ring-offset-2" : ""
      }`}
    >
      {children}

      {/* Top-right Instagram-style reel / carousel corner icon */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-20 text-white/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
      >
        {cornerIcon === "layers" ? (
          <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        ) : (
          <Clapperboard className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        )}
      </span>

      {/* Hover or Info-mode editorial caption drawer */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-black/85 text-white p-2 sm:p-2.5 transition-transform duration-200 ${
          showInfo
            ? "translate-y-0"
            : "translate-y-full group-hover:translate-y-0"
        }`}
      >
        <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-tight text-[#7D95FF] truncate">
          {meta.label}
        </p>
        <p className="text-[9px] sm:text-[11px] leading-tight text-white/90 line-clamp-2">
          {meta.caption}
        </p>
      </div>
    </button>
  );
}

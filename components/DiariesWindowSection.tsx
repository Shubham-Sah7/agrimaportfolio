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
import { AgrimaMarkSvg } from "@/lib/karo-svgs";

interface DiaryTileMeta {
  id: string;
  label: string;
  caption: string;
  proofId: string;
}

const DIARY_TILES: DiaryTileMeta[] = [
  {
    id: "funnels",
    label: "01 / GET FOUND",
    caption: "SEO & GEO growth consulting sessions",
    proofId: "traffic-case-studies",
  },
  {
    id: "hi-agrima",
    label: "TASTEFUL MARKETER",
    caption: "Brand storytelling & user-funnel clarity",
    proofId: "bl-pr-video",
  },
  {
    id: "search-strikes",
    label: "PIPELINE GROWTH",
    caption: "Google & AI search compounding visibility",
    proofId: "traffic-case-studies",
  },
  {
    id: "make-a-case",
    label: "02 / MAKE YOUR CASE",
    caption: "Positioning, Bluelearn PR & landing copy",
    proofId: "bl-pr-video",
  },
  {
    id: "gff-poster",
    label: "EXPERIENCE DESIGN",
    caption: "Discovered · Remembered · Loved",
    proofId: "gff-booth-merch",
  },
  {
    id: "no-slop",
    label: "ANTI-SLOP",
    caption: "Marketing brain + AI. In that order.",
    proofId: "gff-landing-page",
  },
  {
    id: "craft-desk",
    label: "03 / MAKE IT LOVED",
    caption: "GFF booth, merch & tactile packaging",
    proofId: "gff-booth-merch",
  },
  {
    id: "funnel-reset",
    label: "GFF LANDING",
    caption: "Sharp conversion messaging for event traffic",
    proofId: "gff-landing-page",
  },
  {
    id: "linkedin-pop",
    label: "12.7K LINKEDIN",
    caption: "Organic viral storytelling & newsletter systems",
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
      className="relative z-10 px-(--grid-margin) py-[5svh] landscape:py-[8svh]"
    >
      <div className="mx-auto w-full landscape:w-[36svw] mb-[4svh] text-small-p tracking-tight uppercase">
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
            zoomTight ? "p-3 sm:p-5" : "p-6 sm:p-10 landscape:p-14"
          }`}
        >
          {/* Exact 3x3 Square Collage Grid */}
          <div className="mx-auto max-w-[660px] grid grid-cols-3 gap-[5px] sm:gap-[8px]">
            {/* TILE 1: Twilight Street / Studio Loft Mood + Yellow Editorial Overlay */}
            <DiaryTileFrame
              meta={DIARY_TILES[0]}
              highlighted={highlightedIdx === 0}
              showInfo={showInfoBadges}
              cornerIcon="layers"
              onOpen={() => openProofById(DIARY_TILES[0].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <img
                src="/images/studio-reel-poster.jpg"
                alt="Creative marketing desk setup"
                className="w-full h-full object-cover object-[18%_45%] brightness-75 contrast-115 scale-110 group-hover:scale-120 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0012FF]/45 via-transparent to-black/60" />
              <p className="absolute top-[16%] inset-x-3 text-center font-serif italic text-[11px] sm:text-[14px] leading-[1.08] text-[#F7C948] drop-shadow">
                get in, we&apos;re fixing
                <br />
                your user funnels
              </p>
            </DiaryTileFrame>

            {/* TILE 2: Iconic Electric Cobalt #0012FF "Hi, i'm agrima*" Card */}
            <DiaryTileFrame
              meta={DIARY_TILES[1]}
              highlighted={highlightedIdx === 1}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[1].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#0012FF] p-3 sm:p-4 flex flex-col justify-between text-white relative overflow-hidden">
                <div className="mt-2 sm:mt-4 z-10">
                  <span className="block font-serif italic text-[26px] sm:text-[42px] leading-[0.8] tracking-[-0.04em]">
                    Hi,
                  </span>
                  <div className="mt-1 sm:mt-2 flex items-baseline gap-1 font-bold text-[15px] sm:text-[23px] leading-none tracking-[-0.06em]">
                    <span>i&apos;m</span>
                    <span className="bg-black text-white px-1.5 py-0.5 inline-block">
                      agrima*
                    </span>
                  </div>
                </div>
                <img
                  src="/images/agrima-hero.jpg"
                  alt=""
                  className="pointer-events-none absolute -right-4 -bottom-4 w-[58%] h-[58%] object-contain opacity-90 mix-blend-screen grayscale contrast-150 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </DiaryTileFrame>

            {/* TILE 3: Sunlit Garment & Brand World + Translucent Statement */}
            <DiaryTileFrame
              meta={DIARY_TILES[2]}
              highlighted={highlightedIdx === 2}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[2].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <img
                src="/images/studio-reel-poster.jpg"
                alt="Cobalt and cream studio wardrobe"
                className="w-full h-full object-cover object-[22%_52%] scale-125 group-hover:scale-135 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center text-white/85 font-bold text-[12px] sm:text-[18px] leading-[0.95] tracking-[-0.05em]">
                <span>google &amp; ai</span>
                <span>*discovery</span>
                <span>compounds</span>
              </div>
            </DiaryTileFrame>

            {/* TILE 4: Creative Desk + Magazine Cutout Collage Words */}
            <DiaryTileFrame
              meta={DIARY_TILES[3]}
              highlighted={highlightedIdx === 3}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[3].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <img
                src="/images/studio-reel-poster.jpg"
                alt="Agrima desk working session"
                className="w-full h-full object-cover object-[56%_58%] scale-150 group-hover:scale-160 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/15" />
              <span className="absolute top-3 left-2 bg-white text-black font-bold text-[11px] sm:text-[15px] px-1.5 py-0.5 tracking-tight -rotate-3 shadow">
                make
              </span>
              <span className="absolute top-3 right-6 bg-white text-black font-bold text-[11px] sm:text-[15px] px-1.5 py-0.5 tracking-tight rotate-3 shadow">
                a
              </span>
              <span className="absolute bottom-3 left-2 bg-[#0012FF] text-white font-bold text-[10px] sm:text-[13px] px-1.5 py-0.5 tracking-tight rotate-2 shadow">
                tasteful
              </span>
              <span className="absolute bottom-3 right-2 bg-white text-black font-bold text-[11px] sm:text-[14px] px-1.5 py-0.5 tracking-tight -rotate-2 shadow">
                case
              </span>
            </DiaryTileFrame>

            {/* TILE 5: Architectural Crimson & Cobalt Exhibition Placard */}
            <DiaryTileFrame
              meta={DIARY_TILES[4]}
              highlighted={highlightedIdx === 4}
              showInfo={showInfoBadges}
              cornerIcon="layers"
              onOpen={() => openProofById(DIARY_TILES[4].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#E5DEC9] relative flex items-center justify-center p-3 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/3 bg-[#CFC7B0] border-t border-black/10"
                />
                <div className="relative z-10 w-[86%] aspect-[1.5/1] bg-[#A60A14] border border-black/30 shadow-xl -rotate-2 flex flex-col items-center justify-center p-2 text-center text-white group-hover:rotate-0 transition-transform duration-500">
                  <span className="text-[7px] sm:text-[9px] font-bold tracking-[0.08em] uppercase text-white/90">
                    GLOBAL FINTECH FEST · GFF
                  </span>
                  <div className="my-1 sm:my-1.5 flex items-center justify-center gap-2">
                    <AgrimaMarkSvg
                      color="#FFFFFF"
                      className="w-5 h-5 sm:w-7 sm:h-7"
                    />
                    <span className="text-[11px] sm:text-[15px] font-bold tracking-[-0.04em] uppercase">
                      MAKE IT LOVED
                    </span>
                  </div>
                  <span className="text-[7px] sm:text-[8px] uppercase tracking-wider text-white/80">
                    BOOTH · MERCH · DIRECTION
                  </span>
                </div>
              </div>
            </DiaryTileFrame>

            {/* TILE 6: Iconic Deep Crimson #78040C + Electric Cobalt #0012FF Typographic Tile */}
            <DiaryTileFrame
              meta={DIARY_TILES[5]}
              highlighted={highlightedIdx === 5}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[5].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#78040C] flex items-center justify-center p-2 text-center">
                <span className="text-[#0012FF] font-bold text-[18px] sm:text-[28px] leading-[0.86] tracking-[-0.08em] group-hover:scale-105 transition-transform duration-300">
                  slop never
                  <br />
                  makes it
                </span>
              </div>
            </DiaryTileFrame>

            {/* TILE 7: Tactile Still Life (Chrome Sculpture Detail + Brand Gems) */}
            <DiaryTileFrame
              meta={DIARY_TILES[6]}
              highlighted={highlightedIdx === 6}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[6].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#F2ECE1] relative overflow-hidden">
                <img
                  src="/images/agrima-hero.jpg"
                  alt="Sculptural liquid chrome form"
                  className="w-full h-full object-cover object-[40%_32%] scale-125 mix-blend-multiply contrast-115 group-hover:scale-135 transition-transform duration-500"
                />
                {/* Tactile primary color dots echoing the craft collage tile */}
                <span className="absolute top-[22%] left-[24%] w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#0012FF] shadow-sm" />
                <span className="absolute top-[38%] right-[22%] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F7C948] shadow-sm" />
                <span className="absolute bottom-[28%] left-[34%] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#FC3B2F] shadow-sm" />
                <span className="absolute bottom-[18%] right-[28%] w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#32B763] shadow-sm" />
              </div>
            </DiaryTileFrame>

            {/* TILE 8: Pinboard Audit Collage ("the / perfect / funnel / reset") */}
            <DiaryTileFrame
              meta={DIARY_TILES[7]}
              highlighted={highlightedIdx === 7}
              showInfo={showInfoBadges}
              cornerIcon="layers"
              onOpen={() => openProofById(DIARY_TILES[7].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#DCD6CA] relative p-2 sm:p-3 overflow-hidden">
                <div className="grid grid-cols-2 gap-1.5 h-full opacity-90">
                  <div className="bg-white border border-black/15 p-1 flex flex-col justify-between">
                    <span className="text-[7px] font-bold text-[#0012FF]">
                      [01]
                    </span>
                    <span className="text-[8px] font-bold uppercase leading-none">
                      GEO
                    </span>
                  </div>
                  <div className="bg-[#0012FF] text-white p-1 flex flex-col justify-between">
                    <span className="text-[7px] font-bold">[02]</span>
                    <span className="text-[8px] font-bold uppercase leading-none">
                      COPY
                    </span>
                  </div>
                  <div className="bg-[#18181B] text-white p-1 flex flex-col justify-between">
                    <span className="text-[7px] font-bold text-[#7D95FF]">
                      [03]
                    </span>
                    <span className="text-[8px] font-bold uppercase leading-none">
                      GFF
                    </span>
                  </div>
                  <div className="bg-white border border-black/15 p-1 flex flex-col justify-between">
                    <span className="text-[7px] font-bold text-[#0012FF]">
                      [04]
                    </span>
                    <span className="text-[8px] font-bold uppercase leading-none">
                      LEAKS
                    </span>
                  </div>
                </div>
                <span className="absolute top-[12%] left-[12%] text-[#0012FF] font-bold text-[10px] sm:text-[13px] tracking-tight">
                  the
                </span>
                <span className="absolute top-[42%] left-[8%] text-[#0012FF] font-bold text-[10px] sm:text-[13px] tracking-tight">
                  funnel
                </span>
                <span className="absolute bottom-[14%] right-[14%] text-[#0012FF] font-bold text-[10px] sm:text-[13px] tracking-tight">
                  reset
                </span>
              </div>
            </DiaryTileFrame>

            {/* TILE 9: Bright Studio White Cyclorama Cobalt Pop */}
            <DiaryTileFrame
              meta={DIARY_TILES[8]}
              highlighted={highlightedIdx === 8}
              showInfo={showInfoBadges}
              cornerIcon="reel"
              onOpen={() => openProofById(DIARY_TILES[8].proofId)}
              onHoverChange={(h) => setCursorHoverLabel(h ? "OPEN PROOF" : null)}
            >
              <div className="w-full h-full bg-[#F7F8FA] relative flex flex-col items-center justify-center p-2 overflow-hidden">
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-none bg-[#0012FF] -rotate-6 flex items-center justify-center shadow-md group-hover:rotate-0 transition-transform duration-300">
                  <AgrimaMarkSvg
                    color="#FFFFFF"
                    className="w-6 h-6 sm:w-8 sm:h-8"
                  />
                </div>
                <span className="mt-2 sm:mt-3 bg-black text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-tight px-1.5 py-0.5">
                  12.7K · LINKEDIN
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

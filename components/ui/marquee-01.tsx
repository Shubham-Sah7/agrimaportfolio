"use client";

import React from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee-01-utils/marquee";
import { useKaro } from "@/components/KaroContext";

export interface BrandedReviewItem {
  id: string;
  initials: string;
  avatarSrc?: string;
  imageSrc?: string;
  imageFit?: "cover" | "contain";
  metricHeadline?: string;
  name: string;
  username: string;
  context: string;
  reachBadge: string;
  body?: string;
  accentBlue?: boolean;
  links?: { label: string; url: string }[];
  proofTargetId: string;
}

const firstRow: BrandedReviewItem[] = [
  {
    id: "shreyans-1",
    initials: "SS",
    avatarSrc: "/images/people/shreyans-sancheti.jpg",
    name: "Shreyans Sancheti",
    username: "Forbes 30u30 Asia · Linkrunner.io",
    context: "Growth Consulting",
    reachBadge: "32.4K\nLinkedIn",
    accentBlue: true,
    body: "Pinpointed real funnel leaks and turned Google & AI search discovery into steady pipeline.",
    links: [
      { label: "linkrunner.io", url: "http://linkrunner.io" },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/in/shreyans-sancheti/",
      },
    ],
    proofTargetId: "traffic-case-studies",
  },
  {
    id: "yashvi-1",
    initials: "YD",
    avatarSrc: "/images/people/yashvi-dhruv.jpg",
    name: "Yashvi Dhruv",
    username: "Network Lead @Offline Air · ex-Bluelearn",
    context: "Bluelearn PR Video",
    reachBadge: "13.2K\nTwitter",
    accentBlue: false,
    body: "Turned Bluelearn’s story into an unforgettable PR launch film people genuinely felt.",
    links: [{ label: "Twitter / X", url: "https://x.com/YashviDhruvv" }],
    proofTargetId: "bl-pr-video",
  },
  {
    id: "siddhartha-1",
    initials: "SK",
    avatarSrc: "/images/people/siddhartha-kathpalia.jpg",
    name: "Siddhartha Kathpalia",
    username: "AirBnb Superhost · GrowthSchool PMM",
    context: "Viral Distribution",
    reachBadge: "12.7K\nLinkedIn",
    accentBlue: true,
    body: "Sharp storytelling instincts that sparked a standout organic breakout on LinkedIn.",
    links: [],
    proofTargetId: "linkedin-growth",
  },
];

/* Commented out second visual snapshot marquee row per request:
const visualRow: BrandedReviewItem[] = [
  {
    id: "snap-seo",
    initials: "01",
    imageSrc: "/images/work/traffic-gsc-blog.jpg",
    imageFit: "contain",
    metricHeadline: "9.78M IMPRESSIONS",
    name: "US Organic Blog Engine",
    username: "38.4K clicks · Google & AI Search",
    context: "01 / Get Found",
    reachBadge: "SEO &\nGEO",
    accentBlue: false,
    proofTargetId: "traffic-case-studies",
  },
  {
    id: "snap-video",
    initials: "02",
    imageSrc: "/images/work/bl-pr-video.png",
    imageFit: "cover",
    metricHeadline: "27K+ VIDEO VIEWS",
    name: "Bluelearn Brand Film",
    username: "Most-watched PR launch narrative",
    context: "02 / Make Your Case",
    reachBadge: "PR\nSTORY",
    accentBlue: true,
    proofTargetId: "bl-pr-video",
  },
  {
    id: "snap-gff",
    initials: "03",
    imageSrc: "/images/work/gff-booth-pm.png",
    imageFit: "cover",
    metricHeadline: "PM BOOTH VISIT",
    name: "Signzy @ GFF",
    username: "180K B2B audience · Renaissance swag",
    context: "03 / Make It Loved",
    reachBadge: "BRAND\nWORLD",
    accentBlue: false,
    proofTargetId: "gff-booth-merch",
  },
];
*/

const ReviewCard = ({
  initials,
  avatarSrc,
  imageSrc,
  imageFit,
  metricHeadline,
  name,
  username,
  context,
  reachBadge,
  body,
  accentBlue,
  links,
  proofTargetId,
}: BrandedReviewItem) => {
  const { openProofById, setCursorHoverLabel } = useKaro();
  const [imgError, setImgError] = React.useState(false);

  if (imageSrc) {
    return (
      <Card
        onMouseEnter={() => setCursorHoverLabel("OPEN PROOF")}
        onMouseLeave={() => setCursorHoverLabel(null)}
        onClick={() => openProofById(proofTargetId)}
        className="relative h-full w-[76vw] max-w-[360px] min-w-[248px] overflow-hidden rounded-none ring-0 border border-[#E8E8E8] hover:border-black bg-card text-card-foreground shadow-none p-4 transition-colors duration-300 select-none cursor-pointer"
      >
        <div
          className={`absolute top-0 right-0 z-10 flex h-[44px] min-w-[52px] px-2 items-center justify-center text-[10px] font-bold leading-[1.05] text-center uppercase tracking-tight whitespace-pre-line ${
            accentBlue ? "bg-[#0012FF] text-white" : "bg-black text-white"
          }`}
        >
          {reachBadge}
        </div>

        <CardContent className="p-0 flex h-full flex-col justify-between gap-3">
          <div className="aspect-[16/9] w-full border border-black/10 bg-[#FAFAFA] overflow-hidden">
            <img
              src={imageSrc}
              alt={name}
              className={
                imageFit === "contain"
                  ? "h-full w-full object-contain p-1.5 bg-white"
                  : "h-full w-full object-cover"
              }
            />
          </div>

          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[-0.02em] text-[#0012FF]">
                {metricHeadline}
              </p>
              <p className="text-sm font-bold leading-tight uppercase tracking-[-0.025em] truncate mt-0.5">
                {name}
              </p>
              <p className="text-[11px] text-muted-foreground tracking-[-0.015em] truncate">
                {username}
              </p>
            </div>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-bold uppercase tracking-[-0.02em] shrink-0">
              {context}
              <ArrowUpRight className="w-3 h-3" />
            </span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      onMouseEnter={() => setCursorHoverLabel("PROOF")}
      onMouseLeave={() => setCursorHoverLabel(null)}
      className="relative h-full w-[76vw] max-w-[360px] min-w-[248px] overflow-hidden rounded-none ring-0 border border-[#E8E8E8] hover:border-black bg-card text-card-foreground shadow-none p-4 sm:p-6 transition-colors duration-300 select-none"
    >
      <div
        className={`absolute top-0 right-0 z-10 flex h-[48px] min-w-[54px] px-2 items-center justify-center text-[10px] font-bold leading-[1.05] text-center uppercase tracking-tight whitespace-pre-line ${
          accentBlue ? "bg-[#0012FF] text-white" : "bg-black text-white"
        }`}
      >
        {reachBadge}
      </div>

      <CardContent className="p-0 flex h-full flex-col justify-between gap-5">
        <div className="flex flex-row items-center gap-3.5 pr-14">
          {avatarSrc && !imgError ? (
            <div
              className={`h-11 w-11 shrink-0 overflow-hidden rounded-full border ${
                accentBlue ? "border-[#0012FF]" : "border-black/25"
              }`}
            >
              <img
                src={avatarSrc}
                alt={name}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          ) : (
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-xs font-bold tracking-[-0.02em] uppercase ${
                accentBlue
                  ? "bg-[#0012FF] text-white"
                  : "bg-black text-white"
              }`}
            >
              {initials}
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-bold leading-tight text-foreground uppercase tracking-[-0.025em]">
              {name}
            </p>
            <p className="text-[11px] leading-snug tracking-[-0.015em] text-muted-foreground mt-0.5 truncate">
              {username}
            </p>
          </div>
        </div>

        {body && (
          <p className="text-[13px] leading-[1.45] tracking-[-0.02em] text-foreground">
            <Quote className="w-3 h-3 inline mr-1.5 text-[#0012FF] -translate-y-0.5" />
            {body}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-black/10">
          <div className="flex flex-wrap items-center gap-3">
            {links?.map((lnk) => (
              <a
                key={lnk.url}
                href={lnk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[11px] font-bold uppercase tracking-[-0.02em] text-[#0012FF] hover:underline"
              >
                <span>{lnk.label}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openProofById(proofTargetId)}
            className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[-0.02em] text-black hover:text-[#0012FF] transition-colors ml-auto"
          >
            <span>SEE PROOF</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function TestimonialMarqueeDemo() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden py-2">
      <Marquee pauseOnHover className="[--duration:28s] [--gap:1.5rem]">
        {firstRow.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </Marquee>
      {/* Commented out second visual snapshot marquee row per request:
      <Marquee
        reverse
        pauseOnHover
        className="[--duration:30s] [--gap:1.5rem] mt-4"
      >
        {visualRow.map((item) => (
          <ReviewCard key={item.id} {...item} />
        ))}
      </Marquee>
      */}
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-5 sm:w-1/6 bg-gradient-to-r to-transparent z-20" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-5 sm:w-1/6 bg-gradient-to-l to-transparent z-20" />
    </div>
  );
}

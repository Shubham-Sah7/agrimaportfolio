"use client";

import React from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Marquee } from "@/components/ui/marquee-01-utils/marquee";
import { useKaro } from "@/components/KaroContext";

export interface BrandedReviewItem {
  id: string;
  initials: string;
  name: string;
  username: string;
  context: string;
  reachBadge: string;
  body: string;
  accentBlue?: boolean;
  links?: { label: string; url: string }[];
  proofTargetId: string;
}

const brandReviews: BrandedReviewItem[] = [
  {
    id: "shreyans-1",
    initials: "SS",
    name: "Shreyans Sancheti",
    username: "Forbes 30u30, Asia · Founder, Linkrunner.io",
    context: "on Growth Consulting Sessions",
    reachBadge: "32.4K\nLinkedIn",
    accentBlue: true,
    body: "Growth consulting sessions focused on finding real user-funnel leaks and compounding Google & AI search visibility into pipeline.",
    links: [
      { label: "linkrunner.io", url: "http://linkrunner.io" },
      {
        label: "32.4K on LinkedIn",
        url: "https://www.linkedin.com/in/shreyans-sancheti/",
      },
    ],
    proofTargetId: "traffic-case-studies",
  },
  {
    id: "yashvi-1",
    initials: "YD",
    name: "Yashvi Dhruv",
    username: "Network Lead @Offline Air",
    context: "on Bluelearn’s PR Video",
    reachBadge: "13.2K\nTwitter",
    accentBlue: false,
    body: "Sharp positioning and crisp narrative direction that made Bluelearn’s story immediately clear, human, and impossible to scroll past.",
    links: [{ label: "13.2K on Twitter", url: "https://x.com/YashviDhruvv" }],
    proofTargetId: "bl-pr-video",
  },
  {
    id: "siddhartha-1",
    initials: "SK",
    name: "Siddhartha Kathpalia",
    username:
      "AirBnb Superhost · ex-PMM Mentor on GrowthSchool · Limca Record Holder",
    context: "on our recent viral post",
    reachBadge: "12.7K\nLinkedIn",
    accentBlue: true,
    body: "High-taste storytelling and organic distribution instincts that turned a grounded brand moment into a standout LinkedIn breakout.",
    links: [],
    proofTargetId: "linkedin-growth",
  },
  {
    id: "pillar-01",
    initials: "01",
    name: "01 / Get Found",
    username: "SEO & GEO · Search Strategy · Lead & Revenue Growth",
    context: "Traffic Case Studies",
    reachBadge: "GOOGLE\n+ AI",
    accentBlue: false,
    body: "Get discovered on Google and AI search. I improve your visibility and turn high-intent discovery into leads and revenue.",
    links: [],
    proofTargetId: "traffic-case-studies",
  },
  {
    id: "pillar-02",
    initials: "02",
    name: "02 / Make Your Case",
    username: "Positioning · Websites · Landing Pages",
    context: "BL PR Video & GFF Landing Page",
    reachBadge: "CLEAR\nVALUE",
    accentBlue: true,
    body: "Make it easy for people to understand what you do and what value you can add to their life through sharp copy and messaging assets.",
    links: [],
    proofTargetId: "gff-landing-page",
  },
  {
    id: "pillar-03",
    initials: "03",
    name: "03 / Make It Loved",
    username: "Brand Philosophy · Campaigns · Events · Packaging",
    context: "GFF Booth, Merch & Newsletter",
    reachBadge: "MEMOR-\nABLE",
    accentBlue: false,
    body: "Give people something to remember you by. Understanding the why behind the brand to build memorable physical and digital experiences.",
    links: [],
    proofTargetId: "gff-booth-merch",
  },
];

const firstRow = brandReviews.slice(0, 3);
const secondRow = [brandReviews[3], brandReviews[4], brandReviews[5]];

const ReviewCard = ({
  initials,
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

  return (
    <Card
      onMouseEnter={() => setCursorHoverLabel("PROOF")}
      onMouseLeave={() => setCursorHoverLabel(null)}
      className="relative h-full w-[310px] sm:w-[350px] overflow-hidden rounded-none ring-0 border border-[#E8E8E8] hover:border-black bg-card text-card-foreground shadow-none p-5 transition-colors duration-300 select-none"
    >
      {/* Karo-style top-right electric blue / stark black badge */}
      <div
        className={`absolute top-0 right-0 z-10 flex h-[48px] min-w-[54px] px-2 items-center justify-center text-[10px] font-bold leading-[1.05] text-center uppercase tracking-tight whitespace-pre-line ${
          accentBlue ? "bg-[#0012FF] text-white" : "bg-black text-white"
        }`}
      >
        {reachBadge}
      </div>

      <CardContent className="p-0 flex h-full flex-col justify-between gap-4">
        <div className="flex flex-row items-start gap-3 pr-14">
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold tracking-[-0.02em] uppercase ${
              accentBlue
                ? "bg-[#0012FF] text-white"
                : "bg-black text-white"
            }`}
          >
            {initials}
          </div>
          <div className="flex flex-col min-w-0">
            <p className="text-sm font-bold leading-tight text-foreground uppercase tracking-[-0.025em]">
              {name}
            </p>
            <p className="text-[11px] font-bold text-[#0012FF] uppercase tracking-[-0.02em] mt-0.5 flex items-center gap-1">
              <Quote className="w-2.5 h-2.5 shrink-0" />
              <span className="truncate">{context}</span>
            </p>
            <p className="text-[11px] leading-snug tracking-[-0.015em] text-muted-foreground mt-0.5 line-clamp-2">
              {username}
            </p>
          </div>
        </div>

        <p className="text-[13px] leading-[1.38] tracking-[-0.02em] text-foreground">
          {body}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-black/10">
          <div className="flex flex-wrap items-center gap-2.5">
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
      <Marquee pauseOnHover className="[--duration:26s] [--gap:1.25rem]">
        {firstRow.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </Marquee>
      <Marquee
        reverse
        pauseOnHover
        className="[--duration:28s] [--gap:1.25rem] mt-2"
      >
        {secondRow.map((review) => (
          <ReviewCard key={review.id} {...review} />
        ))}
      </Marquee>
      <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r to-transparent z-20" />
      <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l to-transparent z-20" />
    </div>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  PROOF_OF_WORK,
  WORK_CATEGORIES,
  type PillarSlug,
} from "@/lib/agrima-data";
import { ProofCard } from "./ProofCard";

export function WorkClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const rawCat = searchParams.get("pillar") || "all";
  const activeCat: PillarSlug = WORK_CATEGORIES.some((c) => c.id === rawCat)
    ? (rawCat as PillarSlug)
    : "all";
  const [selected, setSelected] = useState<PillarSlug>(activeCat);

  const filtered = useMemo(() => {
    if (selected === "all") return PROOF_OF_WORK;
    return PROOF_OF_WORK.filter((p) => p.pillar === selected);
  }, [selected]);

  const selectCategory = (cat: PillarSlug) => {
    setSelected(cat);
    const params = new URLSearchParams();
    if (cat !== "all") params.set("pillar", cat);
    const qs = params.toString();
    router.push(qs ? `/work?${qs}` : "/work");
  };

  return (
    <div className="min-h-screen bg-white text-black px-(--grid-margin) pt-[84px] sm:pt-[96px] lg:pt-[11svh] pb-[10svh]">
      {/* Display Header: Proof [ MY WORK ] Work */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 w-full leading-[0.82] tracking-normal select-none">
        <h1 className="text-[12vw] sm:text-[13.5svw] font-bold">
          Proof
        </h1>
        <span className="text-[11px] sm:text-details lg:text-small-p tracking-tight uppercase px-1.5 sm:px-3 whitespace-nowrap">
          <span className="sm:hidden">[ MY WORK ]</span>
          <span className="hidden sm:inline">
            [ &nbsp;&nbsp;&nbsp;&nbsp; MY WORK &nbsp;&nbsp;&nbsp;&nbsp; ]
          </span>
        </span>
        <span className="text-[12vw] sm:text-[13.5svw] font-bold">
          Work
        </span>
      </div>

      {/* Category Filter Tabs */}
      <div className="mt-6 sm:mt-[3svh] flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-4 border-b border-black/10">
        {WORK_CATEGORIES.map((cat) => {
          const isActive = selected === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => selectCategory(cat.id)}
              className={`text-[14px] sm:text-xbig-p tracking-tight uppercase transition-colors ${
                isActive
                  ? "font-bold text-black"
                  : "font-normal text-[#B8B8B8] hover:text-black"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Case Studies Grid */}
      <div className="mt-6 sm:mt-[3.5svh] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[18px] lg:gap-[20px]">
        {filtered.map((item) => (
          <ProofCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

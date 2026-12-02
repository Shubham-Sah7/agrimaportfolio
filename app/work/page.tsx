import React, { Suspense } from "react";
import type { Metadata } from "next";
import { WorkClient } from "@/components/WorkClient";

export const metadata: Metadata = {
  title: "Proof of Work – Agrima Dwivedi",
};

export default function WorkPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white px-(--grid-margin) pt-[12svh] text-details uppercase tracking-tight">
          LOADING PROOF OF WORK...
        </div>
      }
    >
      <WorkClient />
    </Suspense>
  );
}

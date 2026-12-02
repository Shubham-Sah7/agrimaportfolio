import type { Metadata } from "next";
import { ResumeClient } from "@/components/ResumeClient";

export const metadata: Metadata = {
  title: "Resume – Agrima Dwivedi",
};

export default function ResumePage() {
  return <ResumeClient />;
}
